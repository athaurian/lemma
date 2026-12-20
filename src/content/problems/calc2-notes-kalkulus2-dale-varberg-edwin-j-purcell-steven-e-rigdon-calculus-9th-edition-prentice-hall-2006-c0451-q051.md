---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q051"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 39
question_label: "8.4 Exercise 39"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

If $\lim_{x \to 0^+} f(x) = \infty$, we define

$$\int_0^\infty f(x)\,dx = \lim_{c \to 0^+}\int_c^1 f(x)\,dx + \lim_{b \to \infty}\int_1^b f(x)\,dx,$$

provided both limits exist. Otherwise, we say that $\int_0^\infty f(x)\,dx$ diverges. Show that $\int_0^\infty \frac{1}{x^p}\,dx$ diverges for all $p$.

## Hint

If $p \ge 1$ look at $\int_0^1$, and if $p \le 1$ look at $\int_1^\infty$. Every $p$ falls into one of these cases.

## Solution

Write $\int_0^\infty x^{-p}dx = \int_0^1 x^{-p}dx + \int_1^\infty x^{-p}dx$ and treat two cases.

Case $p \ge 1$: for $p = 1$, $\int_0^1 \frac{dx}{x} = \lim_{c\to0^+}(-\ln c) = \infty$. For $p > 1$, $\int_c^1 x^{-p}dx = \frac{1 - c^{1-p}}{p-1}$, and $c^{1-p} \to \infty$ as $c \to 0^+$. So $\int_0^1 x^{-p}dx$ diverges.

Case $p \le 1$: for $p = 1$, $\int_1^b \frac{dx}{x} = \ln b \to \infty$. For $p < 1$, $\int_1^b x^{-p}dx = \frac{b^{1-p} - 1}{1-p} \to \infty$. So $\int_1^\infty x^{-p}dx$ diverges.

Every real $p$ satisfies $p \ge 1$ or $p \le 1$, so in every case one of the two pieces diverges, and hence $\int_0^\infty x^{-p}dx$ diverges for all $p$.