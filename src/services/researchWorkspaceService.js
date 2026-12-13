import { requireSupabase } from "../lib/supabaseClient";

const TABLE = "research_workspace_records";

function createId() {
  return (
    globalThis.crypto?.randomUUID?.() ||
    `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
}

export async function getWorkspaceRecords(recordType) {
  const client = requireSupabase();

  const { data, error } = await client
    .from(TABLE)
    .select("*")
    .eq("record_type", recordType)
    .order("updated_at", { ascending: false });

  if (error) throw error;

  return (data || []).map((row) => ({
    ...row.data,
    id: row.record_id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    storagePath: row.storage_path
  }));
}

export async function saveWorkspaceRecord(
  recordType,
  record,
  options = {}
) {
  const client = requireSupabase();

  if (!recordType || !record) {
    throw new Error("A record type and record are required.");
  }

  const recordId = String(record.id || createId());

  const payload = {
    user_id: (await client.auth.getUser()).data.user?.id,
    record_type: recordType,
    record_id: recordId,
    title: String(record.title || record.name || "Untitled"),
    data: {
      ...record,
      id: recordId
    },
    storage_path: options.storagePath || record.storagePath || null
  };

  if (!payload.user_id) {
    throw new Error("Please sign in before saving research records.");
  }

  const { data, error } = await client
    .from(TABLE)
    .upsert(payload, {
      onConflict: "user_id,record_type,record_id"
    })
    .select()
    .single();

  if (error) throw error;

  return {
    ...data.data,
    id: data.record_id,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
    storagePath: data.storage_path
  };
}

export async function deleteWorkspaceRecord(recordType, recordId) {
  const client = requireSupabase();

  const { error } = await client
    .from(TABLE)
    .delete()
    .eq("record_type", recordType)
    .eq("record_id", String(recordId));

  if (error) throw error;

  return true;
}

export async function migrateLocalRecords(recordType, storageKey) {
  const client = requireSupabase();
  const { data: authData, error: authError } =
    await client.auth.getUser();

  if (authError) throw authError;

  if (!authData.user) {
    throw new Error("Sign in before migrating research records.");
  }

  const raw = localStorage.getItem(storageKey);

  if (!raw) return 0;

  let records;

  try {
    records = JSON.parse(raw);
  } catch {
    throw new Error(`Could not read saved ${recordType} records.`);
  }

  if (!Array.isArray(records) || records.length === 0) {
    return 0;
  }

  let migrated = 0;

  for (const record of records) {
    await saveWorkspaceRecord(recordType, record);
    migrated += 1;
  }

  return migrated;
}