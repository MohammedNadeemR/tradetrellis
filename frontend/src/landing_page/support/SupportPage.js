import React, { useMemo, useState } from "react";
import Hero from "./Hero";
import CreateTicket from "./CreateTicket";
import "./support.css";

const categories = [
  { id: "account", label: "Accounts", icon: "fa-user-plus" },
  { id: "funds", label: "Demo balances", icon: "fa-wallet" },
  { id: "platform", label: "Workspace", icon: "fa-chart-line" },
  { id: "orders", label: "Orders", icon: "fa-arrow-right-arrow-left" },
  { id: "holdings", label: "Holdings", icon: "fa-briefcase" },
  { id: "positions", label: "Positions", icon: "fa-chart-pie" },
];

const helpTopics = [
  {
    category: "account",
    title: "How do I create a TradeTrellis account?",
    description: "Sign up with your name, email, and a password of at least eight characters.",
  },
  {
    category: "account",
    title: "How does sign-in work?",
    description: "Your session uses an HTTP-only authentication cookie; signing out clears it.",
  },
  {
    category: "funds",
    title: "Do I need to deposit real money?",
    description: "No. TradeTrellis is a paper-trading project and does not accept deposits.",
  },
  {
    category: "funds",
    title: "Are the displayed balances real?",
    description: "Any balances or prices shown are demo values, not live account or market data.",
  },
  {
    category: "platform",
    title: "Where do I open the portfolio dashboard?",
    description: "The dashboard runs as a separate local app; start it on the configured dashboard URL.",
  },
  {
    category: "platform",
    title: "What can I explore in the workspace?",
    description: "Use the watchlist, simulated order dialogs, holdings, positions, and order history.",
  },
  {
    category: "orders",
    title: "Are buy and sell orders sent to a broker?",
    description: "No. Orders are simulated and stored by this project; they are never routed to a broker.",
  },
  {
    category: "orders",
    title: "Why was a sell order rejected?",
    description: "A sell is rejected if the account does not own the symbol or the requested quantity is too high.",
  },
  {
    category: "holdings",
    title: "Where can I view my holdings?",
    description: "Open Holdings in the dashboard to review the signed-in account's simulated portfolio.",
  },
  {
    category: "holdings",
    title: "How does a buy affect average cost?",
    description: "Additional simulated buys recalculate the holding's weighted-average purchase price.",
  },
  {
    category: "positions",
    title: "Where do positions appear?",
    description: "Open Positions in the dashboard to review position records available to your account.",
  },
];

const commonQuestions = [
  {
    question: "How can I contact customer support?",
    answer:
      "Use the ticket form below to describe your question. It demonstrates a support flow and does not send requests to a live support team.",
  },
  {
    question: "What information should I include in a support request?",
    answer:
      "Choose the closest topic and describe the issue, including the relevant date or order details. Never include your password, PIN, or one-time password.",
  },
  {
    question: "Is TradeTrellis investment advice?",
    answer:
      "No. TradeTrellis is an educational paper-trading project, not a financial service or investment adviser.",
  },
  {
    question: "Where can I find answers to common questions?",
    answer:
      "Search the help topics above or select a category to narrow the results. Open a question to read its summary.",
  },
];

function SupportPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("");

  const filteredTopics = useMemo(() => {
    const query = search.trim().toLowerCase();

    return helpTopics.filter((topic) => {
      const matchesCategory = !activeCategory || topic.category === activeCategory;
      const categoryLabel = categories.find((category) => category.id === topic.category)?.label ?? "";
      const matchesSearch =
        !query ||
        `${topic.title} ${topic.description} ${categoryLabel}`.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const selectCategory = (categoryId) => {
    setActiveCategory((current) => (current === categoryId ? "" : categoryId));
  };

  return (
    <main className="support-page">
      <Hero search={search} onSearchChange={setSearch} />

      <section className="support-content container py-5" aria-labelledby="support-categories-heading">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <div>
            <p className="support-eyebrow mb-2">HELP CENTRE</p>
            <h2 id="support-categories-heading" className="h3 mb-0">
              Browse by topic
            </h2>
          </div>
          {activeCategory && (
            <button
              className="btn btn-link support-clear-filter"
              type="button"
              onClick={() => setActiveCategory("")}
            >
              Clear category filter
            </button>
          )}
        </div>

        <div className="row g-3 mb-5">
          {categories.map((category) => {
            const isSelected = activeCategory === category.id;

            return (
              <div className="col-6 col-md-4 col-lg-2" key={category.id}>
                <button
                  type="button"
                  className={`support-category-card${isSelected ? " is-selected" : ""}`}
                  aria-pressed={isSelected}
                  onClick={() => selectCategory(category.id)}
                >
                  <i className={`fa-solid ${category.icon}`} aria-hidden="true" />
                  <span>{category.label}</span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="support-results-heading d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <h2 className="h4 mb-0">
            {search.trim() || activeCategory ? "Matching help topics" : "Popular help topics"}
          </h2>
          <span className="text-muted small" aria-live="polite">
            {filteredTopics.length} {filteredTopics.length === 1 ? "topic" : "topics"}
          </span>
        </div>

        {filteredTopics.length > 0 ? (
          <div className="row g-3">
            {filteredTopics.map((topic) => (
              <div className="col-md-6" key={topic.title}>
                <details className="support-topic">
                  <summary>{topic.title}</summary>
                  <p className="mb-0 mt-2">{topic.description}</p>
                </details>
              </div>
            ))}
          </div>
        ) : (
          <div className="support-empty-state text-center rounded p-4">
            <h3 className="h5">No matching topics found</h3>
            <p className="text-muted mb-3">Try another search or clear the selected category.</p>
            <button
              className="btn btn-outline-primary"
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("");
              }}
            >
              Clear search and filters
            </button>
          </div>
        )}

        <section className="support-faq mt-5" aria-labelledby="support-faq-heading">
          <h2 id="support-faq-heading" className="h4 mb-3">
            Frequently asked questions
          </h2>
          <div className="support-faq-list">
            {commonQuestions.map(({ question, answer }) => (
              <details className="support-topic" key={question}>
                <summary>{question}</summary>
                <p className="mb-0 mt-2">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <CreateTicket />
      </section>
    </main>
  );
}

export default SupportPage;
