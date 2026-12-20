import {
  generateCourseLessonBlueprints,
} from "./lessonGenerationEngine.js";

export const lessonCatalogue = [];

export const LESSON_CATALOGUE_STATS = {
  totalCourses: 0,
  totalLessons: 0,
  detailedLessons: 0,
  generatedLessons: 0,
  blueprintLessons: 0,
  lessonsByDiscipline: {},
  loadedDisciplines: 0,
  totalDisciplines: 12,
  loading: false,
  complete: false,
};

const COURSE_SOURCES = [
  {
    name: "Microbiology",
    load: () => import("./courses/microbiology.js"),
    exportName: "microbiologyCourses",
  },
  {
    name: "Biochemistry",
    load: () => import("./courses/biochemistry.js"),
    exportName: "biochemistryCourses",
  },
  {
    name: "Botany",
    load: () => import("./courses/botany.js"),
    exportName: "botanyCourses",
  },
  {
    name: "Zoology",
    load: () => import("./courses/zoology.js"),
    exportName: "zoologyCourses",
  },
  {
    name: "Biology",
    load: () => import("./courses/biology.js"),
    exportName: "biologyCourses",
  },
  {
    name: "Anatomy",
    load: () => import("./courses/anatomy.js"),
    exportName: "anatomyCourses",
  },
  {
    name: "Physiology",
    load: () => import("./courses/physiology.js"),
    exportName: "physiologyCourses",
  },
  {
    name: "Genetics",
    load: () => import("./courses/genetics.js"),
    exportName: "geneticsCourses",
  },
  {
    name: "Biomedical Science",
    load: () => import("./courses/biomedical.js"),
    exportName: "biomedicalCourses",
  },
  {
    name: "Neuroscience",
    load: () => import("./courses/neuroscience.js"),
    exportName: "neuroscienceCourses",
  },
  {
    name: "Biotechnology",
    load: () => import("./courses/biotechnology.js"),
    exportName: "biotechnologyCourses",
  },
  {
    name: "Bioinformatics",
    load: () => import("./courses/bioinformatics.js"),
    exportName: "bioinformaticsCourses",
  },
];

const normalize = (value = "") =>
  String(value ?? "").trim().toLowerCase();

let loadingPromise = null;
let detailedLessonMap = new Map();

const yieldToBrowser = () =>
  new Promise((resolve) => setTimeout(resolve, 0));

const notifyCatalogueUpdate = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("bioverse:catalogue-updated")
    );
  }
};

const updateStatistics = () => {
  const disciplines = {};

  let detailed = 0;

  lessonCatalogue.forEach((lesson) => {
    const discipline =
      lesson.discipline || "Unspecified";

    disciplines[discipline] =
      (disciplines[discipline] || 0) + 1;

    if (lesson.isDetailed) detailed += 1;
  });

  LESSON_CATALOGUE_STATS.totalLessons =
    lessonCatalogue.length;

  LESSON_CATALOGUE_STATS.detailedLessons = detailed;

  LESSON_CATALOGUE_STATS.generatedLessons = detailed;

  LESSON_CATALOGUE_STATS.blueprintLessons =
    lessonCatalogue.length - detailed;

  LESSON_CATALOGUE_STATS.lessonsByDiscipline =
    disciplines;
};

const loadDetailedLessons = async () => {
  const [first, second, additional, mic102, mic103, remaining, batch02, batch03, batch04, batch05] = await Promise.all([
    import("./lessons/microbiology/mic101-lesson-01.js"),
    import("./lessons/microbiology/mic101-lesson-02.js"),
    import("./lessons/microbiology/mic101-additional-lessons.js"),
    import("./lessons/microbiology/mic102-lessons-01-10.js"),
    import("./lessons/microbiology/mic103-lessons-01-10.js"),
    import("./lessons/microbiology/mic101-mic102-lessons-11-12.js"),
    import("./lessons/microbiology/microbiology-batch-02-100.js"),
    import("./lessons/microbiology/microbiology-batch-03-100.js"),
    import("./lessons/microbiology/microbiology-batch-04-100.js"),
    import("./lessons/biochemistry/biochemistry-batch-05-100.js"),
  ]);

  const lessons = [
    first.default,
    second.default,
    ...(additional.mic101AdditionalLessons || []),
    ...(mic102.mic102Lessons || []),
    ...(mic103.mic103Lessons01to10 || []),
    ...(await import("./lessons/microbiology/mic104-lessons-01-10.js")).mic104Lessons01to10,
    ...(await import("./lessons/microbiology/mic105-lessons-01-10.js")).mic105Lessons01to10,
    ...(await import("./lessons/microbiology/mic106-lessons-01-10.js")).mic106Lessons01to10,
    ...(await import("./lessons/microbiology/mic201-lessons-01-10.js")).default,
    ...(await import("./lessons/microbiology/mic202-lessons-01-10.js")).mic202Lessons01to10,
    ...(await import("./lessons/microbiology/mic203-lessons-01-10.js")).mic203Lessons01to10,
    ...(await import("./lessons/microbiology/mic204-lessons-01-10.js")).mic204Lessons01to10,
    ...(await import("./lessons/microbiology/mic205-lessons-01-10.js")).mic205Lessons01to10,
    ...(await import("./lessons/microbiology/mic206-lessons-01-08.js")).mic206Lessons01to08,
    ...(remaining.default.mic101Lessons11to12 || []),
    ...(remaining.default.mic102Lessons11to12 || []),
    ...(batch02.microbiologyBatch02Lessons || []),
    ...(batch03.microbiologyBatch03Lessons || []),
    ...(batch04.microbiologyBatch04Lessons || []),
    ...(batch05.biochemistryBatch05Lessons || []),
  ].filter(Boolean);

  const scientificDiagramRules = [
    { course: "mic202", match: /prokaryotic cell|cytoplasm, nucleoid|bacterial cell wall|cell envelope|cell structure/i, id: "bacterial_cell" },
    { course: "mic202", match: /gram-positive|gram-negative/i, id: "gram_envelope" },
    { course: "mic202", match: /biofilm/i, id: "biofilm" },
    { course: "mic203", match: /bacterial growth curve|microbial growth and growth measurement|generation time and growth rate/i, id: "growth_curve" },
    { course: "mic204", match: /dna replication|enzymes involved in dna replication/i, id: "dna_replication" },
    { course: "mic205", match: /biofilm/i, id: "biofilm" },
    { course: "mic205", match: /nitrogen cycle|nitrogen-fixing|nitrogen transformations/i, id: "nitrogen_cycle" },
    { course: "mic206", match: /phagocytosis|natural killer/i, id: "phagocytosis" },
    { course: "mic206", match: /antigens and antibodies|b-lymphocyte|antibody responses/i, id: "antibody" },
    { course: "mic203", match: /metabolic regulation|metabolic adaptation/i, id: "growth_curve" },
    { course: "mic204", match: /transformation|transduction|conjugation|genetic variation|antibiotic resistance/i, id: "gene_transfer" },
    { course: "mic206", match: /t-lymphocyte|immunological memory|vaccination/i, id: "t_cell_synapse" },
    { course: "mic206", match: /normal microbiota|host health|pathogenicity|host defence/i, id: "phagocytosis" },
    { course: "mic301", match: /clinical|specimen|diagnos|laboratory|infection|pathogen|transmission|staining|culture|susceptibility|resistance|hospital/i, id: "clinical_workflow" },
    { course: "mic301", match: /gram-positive|gram-negative|bacterial pathogen/i, id: "gram_envelope" },
    { course: "mic302", match: /virus|viral|antiviral|vaccin/i, id: "viral_particle" },
    { course: "mic303", match: /fung|mycos|yeast|mould|hypha/i, id: "fungal_morphology" },
    { course: "mic303", match: /parasite|protozo|helminth|host relationship|life cycle/i, id: "parasite_cycle" },
    { course: "mic304", match: /ferment|yoghurt|cheese|dairy|starter culture/i, id: "food_fermentation" },
    { course: "mic305", match: /industrial|fermentation|bioreactor|oxygen transfer|process control|downstream|production/i, id: "bioreactor" },
    { course: "mic306", match: /susceptibility|enumeration|culture|microscopy|staining|identification/i, id: "susceptibility_plate" },
    { course: "mic401", match: /pathogen|pathogenesis|virulence|immune|clinical|specimen|diagnos|outbreak|infection/i, id: "clinical_workflow" },
    { course: "mic402", match: /genome|gene regulation|operon|transcription|recombination|horizontal gene transfer|sequencing/i, id: "gene_regulation" },
    { course: "mic302", match: /attachment|entry|genome replication|protein synthesis|assembly|maturation|release|persistent|latent|chronic/i, id: "viral_particle" },
    { course: "mic303", match: /laboratory diagnosis of parasitic/i, id: "parasite_cycle" },
    { course: "mic304", match: /food|contamination|spoilage|preservation|safety/i, id: "food_hurdles" },
    { course: "mic305", match: /strain improvement|batch|fed-batch|continuous/i, id: "bioreactor" },
    { course: "mic306", match: /aseptic|sterilisation|cultivation|colony morphology|microscopic findings|quality assurance/i, id: "clinical_workflow" },
    { course: "mic401", match: /adhesion|toxins|immunopathology|advanced microbial identification|emerging|re-emerging/i, id: "clinical_workflow" },
    { course: "mic402", match: /mobile genetic|comparative microbial genomics|evolution of microbial populations/i, id: "gene_regulation" },
    { course: "mic403", match: /.*/, id: "bioreactor" },
    { course: "mic404", match: /.*/, id: "food_hurdles" },
    { course: "mic405", match: /.*/, id: "gene_transfer" },
    { course: "mic406", match: /.*/, id: "susceptibility_plate" },
    { course: "mic501", match: /.*/, id: "growth_curve" },
    { course: "mic502", match: /.*/, id: "clinical_workflow" },
    { course: "mic503", match: /.*/, id: "viral_particle" },
    { course: "mic504", match: /.*/, id: "nitrogen_cycle" },
    { course: "mic505", match: /.*/, id: "bioreactor" },
    { course: "mic506", match: /.*/, id: "gene_transfer" },
  ];

  lessons.forEach((lesson) => {
    const course = normalize(lesson.courseCode);
    const title = lesson.title || "";
    const matches = scientificDiagramRules.filter((item) =>
      course === item.course && item.match.test(title)
    );
    const visuals = Array.isArray(lesson.diagramsAndIllustrations)
      ? lesson.diagramsAndIllustrations
      : [];
    matches.forEach((rule) => {
      if (!visuals.some((visual) => visual?.diagramId === rule.id)) {
        visuals.push({
          type: "scientific",
          title: title + " — " + rule.id.replaceAll("_", " ") + " illustration",
          diagramId: rule.id,
        });
      }
    });
    lesson.diagramsAndIllustrations = visuals;
  });

  detailedLessonMap = new Map(
    lessons.map((lesson) => [
      `${normalize(lesson.courseCode)}::${normalize(lesson.title)}`,
      lesson,
    ])
  );
};

const addCourseLessons = (courses) => {
  const safeCourses = Array.isArray(courses)
    ? courses
    : [];

  safeCourses.forEach((course) => {
    const blueprints =
      generateCourseLessonBlueprints(course);

    blueprints.forEach((blueprint) => {
      const detailedLesson = detailedLessonMap.get(
        `${normalize(blueprint.courseCode)}::${normalize(blueprint.title)}`
      );

      lessonCatalogue.push({
        ...blueprint,
        ...(detailedLesson || {}),

        id: detailedLesson?.id || blueprint.id,

        // Preserve the complete lesson object.
        // Do not replace it with the blueprint description.
        content:
          detailedLesson ||
          blueprint.description ||
          "",

        duration:
          detailedLesson?.duration ||
          blueprint.duration,

        isDetailed: Boolean(detailedLesson),

        isGenerated: Boolean(detailedLesson),

        generationStatus: detailedLesson
          ? "complete"
          : "blueprint",
      });
    });
  });

  LESSON_CATALOGUE_STATS.totalCourses +=
    safeCourses.length;

  updateStatistics();
};

export const loadLessonCatalogue = () => {
  if (LESSON_CATALOGUE_STATS.complete) {
    return Promise.resolve(lessonCatalogue);
  }

  if (loadingPromise) {
    return loadingPromise;
  }

  loadingPromise = (async () => {
    LESSON_CATALOGUE_STATS.loading = true;
    LESSON_CATALOGUE_STATS.complete = false;

    notifyCatalogueUpdate();

    try {
      await loadDetailedLessons();

      for (
        let index = 0;
        index < COURSE_SOURCES.length;
        index += 1
      ) {
        const source = COURSE_SOURCES[index];

        const module = await source.load();

        const courses = module[source.exportName] || [];

        addCourseLessons(courses);

        LESSON_CATALOGUE_STATS.loadedDisciplines =
          index + 1;

        notifyCatalogueUpdate();

        await yieldToBrowser();
      }

      LESSON_CATALOGUE_STATS.loading = false;
      LESSON_CATALOGUE_STATS.complete = true;

      updateStatistics();
      notifyCatalogueUpdate();

      return lessonCatalogue;
    } catch (error) {
      LESSON_CATALOGUE_STATS.loading = false;
      loadingPromise = null;

      notifyCatalogueUpdate();

      console.error(
        "BIOVERSE curriculum loading failed:",
        error
      );

      throw error;
    }
  })();

  return loadingPromise;
};

export const getLessonsByCourse = (courseCode) =>
  lessonCatalogue.filter(
    (lesson) =>
      normalize(lesson.courseCode) === normalize(courseCode)
  );

export const getLessonsByDiscipline = (discipline) =>
  lessonCatalogue.filter(
    (lesson) =>
      normalize(lesson.discipline) === normalize(discipline)
  );

export const getLessonById = (lessonId) =>
  lessonCatalogue.find(
    (lesson) => lesson.id === lessonId
  );

export const getLessonByCourseAndTitle = (
  courseCode,
  title
) =>
  lessonCatalogue.find(
    (lesson) =>
      normalize(lesson.courseCode) === normalize(courseCode) &&
      normalize(lesson.title) === normalize(title)
  );

export const getLessonsByGenerationStatus = (status) =>
  lessonCatalogue.filter(
    (lesson) => lesson.generationStatus === status
  );

export default lessonCatalogue;