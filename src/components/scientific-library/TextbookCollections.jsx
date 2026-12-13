import React from "react";
import {
  BookOpen,
  ExternalLink,
  Globe,
  Microscope,
  Library,
  ArrowUpRight,
} from "lucide-react";

import {
  LIBRARY_COLLECTIONS,
  TEXTBOOK_COLLECTION_LINKS,
  getCollectionResources,
} from "../../data/scientificLibraryCatalogue";

const ICONS = [
  BookOpen,
  Microscope,
  Library,
  Globe,
  BookOpen,
];

export default function TextbookCollections({
  onOpenCollection,
}) {
  const collections = LIBRARY_COLLECTIONS || [];

  return (
    <section className="sv-textbook-collections">
      <div className="sv-collections-heading">
        <div>
          <span className="sv-library-eyebrow">
            CURATED SCIENTIFIC KNOWLEDGE
          </span>

          <h2>Textbook Collections</h2>

          <p>
            Explore organised scientific reading collections
            and trusted external academic libraries.
          </p>
        </div>

        <Library size={28} />
      </div>

      <div className="sv-collections-grid">
        {collections.map((collection, index) => {
          const Icon = ICONS[index % ICONS.length];
          const resources = getCollectionResources(
            collection.id
          );

          return (
            <article
              className="sv-collection-card"
              key={collection.id}
            >
              <div className="sv-collection-card-icon">
                <Icon size={25} />
              </div>

              <div className="sv-collection-card-content">
                <span>
                  {resources.length} resources
                </span>

                <h3>{collection.title}</h3>

                <p>{collection.description}</p>

                <button
                  type="button"
                  onClick={() =>
                    onOpenCollection?.(collection)
                  }
                >
                  Explore collection
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="sv-external-library-section">
        <div className="sv-external-library-heading">
          <div>
            <h3>External Scientific Libraries</h3>
            <p>
              Access established platforms hosting textbooks,
              open-access books, and research publications.
            </p>
          </div>

          <Globe size={25} />
        </div>

        <div className="sv-external-library-grid">
          {TEXTBOOK_COLLECTION_LINKS.map((resource) => (
            <a
              key={resource.id || resource.url}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="sv-external-library-card"
            >
              <div>
                <BookOpen size={19} />
                <strong>{resource.title}</strong>
              </div>

              <p>{resource.description}</p>

              <span>
                Visit resource
                <ExternalLink size={14} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}