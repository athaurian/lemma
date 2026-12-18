---
id: "calc1-notes-varberg-calculus-c0268-q285"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 312 / book p. 307)"
audit_notes:
  - "Figure 11 is a vector drawing and is not reproduced."
references:
  - kind: figure
    label: Figure 11
    source: Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 312

---

## Problem

Figure 11 shows temperature $T$ as a function of time $t$ (measured in hours past midnight) for one day in St. Louis, Missouri.

(a) Approximate the average temperature for the day.

(b) Must there be a time when the temperature is equal to the average temperature for the day? Explain.

## Hint

The average is $\frac{1}{24}\int_0^{24}T(t)\,dt$, and for (b) apply the Mean Value Theorem for Integrals to the continuous function $T$.

## Solution

(a) The average temperature is $\frac{1}{24}\int_0^{24}T(t)\,dt$, estimated from the graph.

(b) Yes, provided $T$ is continuous: by the Mean Value Theorem for Integrals there is a time $c$ in $(0,24)$ with $T(c)$ equal to the average. The graph of Figure 11 is a continuous curve, so such a time must exist (the IVT argument applies directly).

The figure is not reproduced here, so the numerical average cannot be estimated.
