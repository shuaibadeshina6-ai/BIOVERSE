-- =====================================================
-- BIOVERSE ASSESSMENT & EXAMINATION CENTRE
-- Database Schema v1.0
-- =====================================================

create extension if not exists pgcrypto;

-- =====================================================
-- 1. ASSESSMENT ATTEMPTS
-- =====================================================

create table if not exists public.assessment_attempts (
    id uuid primary key default gen_random_uuid(),

    user_id uuid not null
        references auth.users(id) on delete cascade,

    session_id text,
    title text not null,

    discipline text not null,
    academic_level text not null,

    assessment_type text not null
        check (
            assessment_type in (
                'practice',
                'examination',
                'theory',
                'practical',
                'mixed'
            )
        ),

    topic text,

    questions jsonb not null default '[]'::jsonb,
    answers jsonb not null default '{}'::jsonb,
    marking_breakdown jsonb not null default '[]'::jsonb,

    awarded_marks numeric(10,2) default 0,
    maximum_marks numeric(10,2) default 0,

    percentage numeric(6,2) default 0,

    passed boolean,
    fully_marked boolean default false,

    status text not null default 'submitted'
        check (
            status in (
                'submitted',
                'awaiting_ai_marking',
                'marked',
                'failed',
                'abandoned'
            )
        ),

    ai_feedback jsonb default '{}'::jsonb,

    started_at timestamptz,
    submitted_at timestamptz default now(),
    marked_at timestamptz,

    duration_seconds integer default 0,

    created_at timestamptz default now(),
    updated_at timestamptz default now(),

    constraint valid_percentage
        check (percentage >= 0 and percentage <= 100),

    constraint valid_marks
        check (
            awarded_marks >= 0
            and maximum_marks >= 0
            and awarded_marks <= maximum_marks
        )
);

create index if not exists
assessment_attempts_user_idx
on public.assessment_attempts(user_id);

create index if not exists
assessment_attempts_discipline_idx
on public.assessment_attempts(discipline);

create index if not exists
assessment_attempts_created_idx
on public.assessment_attempts(created_at desc);


-- =====================================================
-- 2. BIOVERSE CERTIFICATES
-- =====================================================

create table if not exists public.bioverse_certificates (
    id uuid primary key default gen_random_uuid(),

    certificate_id text not null unique,

    user_id uuid not null
        references auth.users(id) on delete cascade,

    discipline text not null,
    academic_level text not null,

    certificate_title text not null,

    average_percentage numeric(6,2) not null,

    assessment_count integer not null default 0,

    issue_date timestamptz not null default now(),

    expiry_date timestamptz,

    status text not null default 'pending'
        check (
            status in (
                'pending',
                'issued',
                'revoked',
                'expired'
            )
        ),

    verification_notes text,

    issued_by uuid
        references auth.users(id),

    created_at timestamptz default now(),

    constraint valid_certificate_average
        check (
            average_percentage >= 0
            and average_percentage <= 100
        )
);

create index if not exists
bioverse_certificates_user_idx
on public.bioverse_certificates(user_id);

create index if not exists
bioverse_certificates_status_idx
on public.bioverse_certificates(status);


-- =====================================================
-- 3. ASSESSMENT PROGRESS SUMMARY
-- =====================================================

create table if not exists public.assessment_progress (
    id uuid primary key default gen_random_uuid(),

    user_id uuid not null
        references auth.users(id) on delete cascade,

    discipline text not null,
    academic_level text not null,

    total_attempts integer not null default 0,
    passed_attempts integer not null default 0,

    average_percentage numeric(6,2) default 0,
    highest_percentage numeric(6,2) default 0,

    updated_at timestamptz default now(),

    unique(user_id, discipline, academic_level),

    constraint valid_progress_average
        check (
            average_percentage >= 0
            and average_percentage <= 100
        ),

    constraint valid_progress_highest
        check (
            highest_percentage >= 0
            and highest_percentage <= 100
        )
);

create index if not exists
assessment_progress_user_idx
on public.assessment_progress(user_id);


-- =====================================================
-- 4. CERTIFICATE VERIFICATION
-- =====================================================

create or replace function public.verify_bioverse_certificate(
    lookup_id text
)
returns table (
    certificate_id text,
    certificate_title text,
    discipline text,
    academic_level text,
    issue_date timestamptz,
    certificate_status text,
    verification_result text
)
language sql
security definer
set search_path = ''
as $$
    select
        c.certificate_id,
        c.certificate_title,
        c.discipline,
        c.academic_level,
        c.issue_date,
        c.status as certificate_status,

        case
            when c.status = 'issued' then 'VALID'
            when c.status = 'revoked' then 'REVOKED'
            when c.status = 'expired' then 'EXPIRED'
            else 'NOT VERIFIED'
        end as verification_result

    from public.bioverse_certificates c
    where c.certificate_id = lookup_id
    limit 1;
$$;

revoke all on function
public.verify_bioverse_certificate(text)
from public;

grant execute on function
public.verify_bioverse_certificate(text)
to anon, authenticated;


-- =====================================================
-- 5. ROW LEVEL SECURITY
-- =====================================================

alter table public.assessment_attempts
enable row level security;

alter table public.bioverse_certificates
enable row level security;

alter table public.assessment_progress
enable row level security;


-- Assessment records: users can read their own records.

drop policy if exists
"Users read own assessment attempts"
on public.assessment_attempts;

create policy
"Users read own assessment attempts"
on public.assessment_attempts
for select
to authenticated
using (auth.uid() = user_id);


-- Assessment records: users can submit their own records.

drop policy if exists
"Users insert own assessment attempts"
on public.assessment_attempts;

create policy
"Users insert own assessment attempts"
on public.assessment_attempts
for insert
to authenticated
with check (auth.uid() = user_id);


-- Assessment records: users can update their own records.

drop policy if exists
"Users update own assessment attempts"
on public.assessment_attempts;

create policy
"Users update own assessment attempts"
on public.assessment_attempts
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);


-- Certificates: users can read their own certificates.

drop policy if exists
"Users read own certificates"
on public.bioverse_certificates;

create policy
"Users read own certificates"
on public.bioverse_certificates
for select
to authenticated
using (auth.uid() = user_id);


-- Progress: users can read their own progress.

drop policy if exists
"Users read own assessment progress"
on public.assessment_progress;

create policy
"Users read own assessment progress"
on public.assessment_progress
for select
to authenticated
using (auth.uid() = user_id);


-- Progress: users can insert their own progress.

drop policy if exists
"Users insert own assessment progress"
on public.assessment_progress;

create policy
"Users insert own assessment progress"
on public.assessment_progress
for insert
to authenticated
with check (auth.uid() = user_id);


-- Progress: users can update their own progress.

drop policy if exists
"Users update own assessment progress"
on public.assessment_progress;

create policy
"Users update own assessment progress"
on public.assessment_progress
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);


-- =====================================================
-- 6. RESTRICT CERTIFICATE ISSUANCE
-- =====================================================

-- Ordinary authenticated users cannot issue certificates.
-- Only trusted server-side service-role operations
-- should create or update certificate records.

revoke insert, update, delete
on public.bioverse_certificates
from anon, authenticated;

-- Ordinary users cannot delete assessment records
-- through the client application.

revoke delete
on public.assessment_attempts
from anon, authenticated;


-- =====================================================
-- 7. DATABASE COMMENTS
-- =====================================================

comment on table public.assessment_attempts is
'BIOVERSE student assessment attempts, submitted answers and marking results.';

comment on table public.bioverse_certificates is
'BIOVERSE academic certificates and their verification status.';

comment on table public.assessment_progress is
'BIOVERSE academic assessment progress summaries by discipline and level.';

comment on function public.verify_bioverse_certificate(text) is
'Public certificate verification by unique certificate ID.';


-- =====================================================
-- END OF BIOVERSE ASSESSMENT SCHEMA
-- =====================================================