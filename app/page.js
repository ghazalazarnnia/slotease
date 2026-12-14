"use client";

import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import PageHeader from "@/components/PageHeader";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/lib/services";
import { db, isFirebaseConfigured } from "@/lib/firebase";

export default function Home() {
  const [services, setServices] = useState(
    isFirebaseConfigured ? [] : SERVICES,
  );
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isFirebaseConfigured) {
      return;
    }

    getDocs(collection(db, "services"))
      .then((snapshot) =>
        setServices(
          snapshot.docs.map((document) => ({
            ...document.data(),
            id: document.id,
          })),
        ),
      )
      .catch(() => setError("Couldn't load appointments. Try refreshing."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Find a doctor"
        subtitle="Choose a doctor and find a time that works for you."
      />
      <section>
        <h2 className="mb-4 text-[22px] font-bold">Available appointments</h2>
        {!isFirebaseConfigured && (
          <p className="mb-3 text-xs text-ink-muted">Showing sample data</p>
        )}
        {loading && (
          <p className="text-ink-muted" role="status">
            Loading appointments…
          </p>
        )}
        {error && (
          <p className="text-brand-700" role="alert">
            {error}
          </p>
        )}
        {!loading && !error && services.length === 0 && (
          <p className="text-ink-muted">
            No appointments are available right now.
          </p>
        )}
        <div className="grid gap-4 md:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>
    </div>
  );
}
