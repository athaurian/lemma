---
id: "calc1-notes-varberg-calculus-c0431-q131"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 131
question_label: "Problem Set 8.3 #40"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 449)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Let $f$ be a nonnegative continuous function defined on $0\le x<\infty$ with $\displaystyle\int_0^{\infty}f(x)\,dx<\infty$. Show that

(a) if $\lim_{x\to\infty}f(x)$ exists it must be 0;

(b) it is possible that $\lim_{x\to\infty}f(x)$ does not exist.

## Hint

For (a) suppose the limit were $L>0$ and compare $f$ with $L/2$ for large $x$. For (b) draw many tall narrow spikes whose areas form a convergent series.

## Solution

(a) Suppose $\lim_{x\to\infty}f(x)=L>0$. Then for large $x$, $f(x)\ge L/2$, so $\int_{x_0}^{b}f\ge \frac{L}{2}(b-x_0)\to\infty$, contradicting convergence of the integral. Since $f\ge 0$, the limit cannot be negative either, so if it exists it must be 0.

(b) Example: define triangular spikes of height 1 on intervals of width $2^{-2n}$ around $x=n$ (for $n=1,2,\dots$). The total area is at most $\sum 2^{-2n}=\frac13$, so the integral converges, yet $f$ attains the value 1 infinitely often and is 0 between spikes, so $\lim_{x\to\infty}f(x)$ does not exist.
