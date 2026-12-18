---
id: "calc1-notes-varberg-calculus-c0378-q168"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.3"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-3"
question_number: 33
question_label: "33"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)"
rubric_files: []
has_diagram: false
references:
  - kind: example
    label: Example 6
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 392
    excerpt: ■ EXAMPLE 6 If m and n are positive integers, show that sin mx sin nx dx = e

---

## Problem

Let $f(x) = \sum_{n=1}^{N} a_n\sin(nx)$. Use Example 6 to show each of the following for a positive integer $m$. (a) $\frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin(mx)\,dx = a_m$ if $m \le N$, and $0$ if $m > N$. (b) $\frac{1}{\pi}\int_{-\pi}^{\pi} f^2(x)\,dx = \sum_{n=1}^{N} a_n^2$.

## Hint

Use the orthogonality $\frac{1}{\pi}\int_{-\pi}^{\pi}\sin(nx)\sin(kx)\,dx = \delta_{nk}$.

## Solution

(a) By orthogonality, $\frac{1}{\pi}\int f(x)\sin(mx)dx = \sum_n a_n\delta_{nm}$, which is $a_m$ when $m \le N$ and $0$ otherwise. (b) Expanding $f^2$ and integrating term by term, $\frac{1}{\pi}\int f^2 = \sum_n\sum_k a_na_k\delta_{nk} = \sum_n a_n^2$.
