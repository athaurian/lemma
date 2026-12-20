---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q230"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 6, Review and Preview Problems (Ch. 5 to Ch. 6)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-preview"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q230.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 333)"
rubric_files: []
has_diagram: false
---

## Problem

For Problems 5-8, let $F(x) = \int_{1}^{x} \frac{1}{t}\,dt$ and find the following.

$$F'(x)$$

## Hint

Apply the Fundamental Theorem of Calculus, differentiating an integral with respect to its upper limit.

## Solution

The integrand $\frac{1}{t}$ is continuous for $t > 0$, so the Fundamental Theorem of Calculus applies and
$$F'(x) = \frac{d}{dx}\int_{1}^{x} \frac{1}{t}\,dt = \frac{1}{x}, \quad x > 0.$$
Equivalently, $F(x) = \ln x - \ln 1 = \ln x$, so $F'(x) = \frac{1}{x}$.

$$\boxed{F'(x) = \frac{1}{x} \text{ for } x > 0}$$
