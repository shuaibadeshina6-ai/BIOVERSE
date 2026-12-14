import React, { useState } from "react";
import {
  BookOpen,
  ExternalLink,
  Globe,
  Microscope,
  Library,
  ArrowUpRight,
  ArrowLeft,
} from "lucide-react";

import {
  LIBRARY_COLLECTIONS,
  TEXTBOOK_COLLECTION_LINKS,
  getCollectionResources,
} from "../../data/scientificLibraryCatalogue";

import ResourceCard from "./ResourceCard";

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
  const [selectedCollection, setSelectedCollection] =
    useState(null);

  const collections = LIBRARY_COLLECTIONS || [];

  const openCollection = (collection) => {
    if (typeof onOpenCollection === "function") {
      onOpenCollection(collection);
      return;
    }

    setSelectedCollection(collection);
  };

  const returnToCollections = () => {
    setSelectedCollection(null);
  };

  if (selectedCollection) {
    const resources = getCollectionResources(
      selectedCollection.id
    );

    return (
      <section className="sv-textbook-collections">
        <div className="sv-library-section-heading">
          <div>
            <span className="sv-library-eyebrow">
              SCIENTIFIC LIBRARY COLLECTION
            </span>

            <h2>{selectedCollection.title}</h2>

            <p>{selectedCollection.description}</p>
          </div>

          <button
            type="button"
            className="sv-refresh-button"
            onClick={returnToCollections}
            aria-label="Back to all collections"
            title="Back to all collections"
          >
            <ArrowLeft size={19} />
          </button>
        </div>

        <p className="sv-collection-result-count">
          {resources.length} curated resources
        </p>

        {resources.length > 0 ? (
          <div className="sv-library-resource-grid">
            {resources.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                showUploader={false}
              />
            ))}
          </div>
        ) : (
          <div className="sv-library-empty">
            <Library size={38} />

            <h3>No resources in this collection yet</h3>

            <p>
              This collection is ready for resources. Check
              back as the BIOVERSE library expands.
            </p>

            <button
              type="button"
              onClick={returnToCollections}
            >
              Back to collections
            </button>
          </div>
        )}
      </section>
    );
  }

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
                  onClick={() => openCollection(collection)}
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