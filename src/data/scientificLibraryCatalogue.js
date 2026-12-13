import {
  referenceLibrary,
  RESOURCE_TYPES,
} from "./referenceLibrary";

export const LIBRARY_COLLECTIONS = [
  {
    id: "open-textbooks",
    title: "Open Textbook Collections",
    description:
      "Free and openly accessible textbooks for learning across the life sciences.",
    icon: "BookOpen",
    resourceIds: ["mic-ref-003", "general-ref-006"],
    featured: true,
  },
  {
    id: "microbiology-library",
    title: "Microbiology Textbook Collection",
    description:
      "Core and advanced references covering microbial diversity, physiology, genetics and applications.",
    icon: "Microscope",
    disciplineId: "microbiology",
    featured: true,
  },
  {
    id: "biomedical-research",
    title: "Biomedical Research Collection",
    description:
      "Scientific literature, biomedical databases and research publications.",
    icon: "Dna",
    resourceIds: [
      "general-ref-001",
      "general-ref-002",
      "general-ref-005",
    ],
    featured: true,
  },
  {
    id: "academic-journals",
    title: "Scientific Journals",
    description:
      "Discover scientific journals and research publishing platforms.",
    icon: "Newspaper",
    resourceIds: [
      "general-ref-003",
      "general-ref-007",
      "general-ref-008",
    ],
    featured: false,
  },
  {
    id: "advanced-life-sciences",
    title: "Advanced Life Sciences",
    description:
      "Specialist references for advanced undergraduate and postgraduate study.",
    icon: "GraduationCap",
    resourceIds: [
      "mic-ref-005",
      "mic-ref-006",
      "mic-ref-007",
      "mic-ref-008",
      "mic-ref-010",
    ],
    featured: false,
  },
];

export const TEXTBOOK_COLLECTION_LINKS = [
  {
    id: "openstax",
    title: "OpenStax",
    description:
      "Free, peer-reviewed and openly licensed textbooks.",
    category: "Open Textbooks",
    url: "https://openstax.org/subjects/science",
    access: "Free",
  },
  {
    id: "ncbi-bookshelf",
    title: "NCBI Bookshelf",
    description:
      "Free biomedical books, reports and scientific documents.",
    category: "Biomedical Books",
    url: "https://www.ncbi.nlm.nih.gov/books/",
    access: "Free",
  },
  {
    id: "open-textbook-library",
    title: "Open Textbook Library",
    description:
      "A collection of openly licensed academic textbooks.",
    category: "Open Textbooks",
    url: "https://open.umn.edu/opentextbooks",
    access: "Free",
  },
  {
    id: "doab",
    title: "Directory of Open Access Books",
    description:
      "Discover peer-reviewed open-access academic books.",
    category: "Academic Books",
    url: "https://www.doabooks.org/",
    access: "Free",
  },
  {
    id: "pubmed-central",
    title: "PubMed Central",
    description:
      "A free full-text archive of biomedical and life sciences research.",
    category: "Research Articles",
    url: "https://pmc.ncbi.nlm.nih.gov/",
    access: "Free",
  },
  {
    id: "biodiversity-heritage",
    title: "Biodiversity Heritage Library",
    description:
      "A digital library of biodiversity literature and natural history resources.",
    category: "Biological Sciences",
    url: "https://www.biodiversitylibrary.org/",
    access: "Free",
  },
];

export function getCollectionResources(collectionId) {
  const collection = LIBRARY_COLLECTIONS.find(
    (item) => item.id === collectionId
  );

  if (!collection) return [];

  if (collection.resourceIds) {
    return referenceLibrary.filter((resource) =>
      collection.resourceIds.includes(resource.id)
    );
  }

  if (collection.disciplineId) {
    return referenceLibrary.filter(
      (resource) =>
        resource.disciplineId === collection.disciplineId
    );
  }

  return [];
}

export function getFeaturedCollections() {
  return LIBRARY_COLLECTIONS.filter(
    (collection) => collection.featured
  );
}

export function getLibraryReferenceStats() {
  return {
    totalReferences: referenceLibrary.length,
    textbooks: referenceLibrary.filter(
      (item) => item.type === RESOURCE_TYPES.TEXTBOOK
    ).length,
    openBooks: referenceLibrary.filter(
      (item) => item.type === RESOURCE_TYPES.OPEN_BOOK
    ).length,
    researchResources: referenceLibrary.filter(
      (item) =>
        item.type === RESOURCE_TYPES.RESEARCH ||
        item.type === RESOURCE_TYPES.DATABASE ||
        item.type === RESOURCE_TYPES.JOURNAL
    ).length,
    externalCollections: TEXTBOOK_COLLECTION_LINKS.length,
  };
}