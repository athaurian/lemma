---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q351"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 33
question_label: "4.2 Exercise 33"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that $\int_a^b x\,dx = \frac12(b^2 - a^2)$ by completing the following argument. For the partition $a = x_0 < x_1 < \cdots < x_n = b$, choose $\bar{x}_i = \frac12(x_{i-1} + x_i)$. Then $R_P = \sum_{i=1}^{n}\bar{x}_i\Delta x_i = \frac12\sum_{i=1}^{n}(x_i + x_{i-1})(x_i - x_{i-1})$. Now simplify $R_P$ (collapsing sum) and take a limit.

## Hint

$(x_i + x_{i-1})(x_i - x_{i-1}) = x_i^2 - x_{i-1}^2$.

## Solution

Since $(x_i + x_{i-1})(x_i - x_{i-1}) = x_i^2 - x_{i-1}^2$, the sum telescopes:
$$R_P = \frac12\sum_{i=1}^n\left(x_i^2 - x_{i-1}^2\right) = \frac12\left(x_n^2 - x_0^2\right) = \frac12\left(b^2 - a^2\right).$$
This is independent of the partition, so its limit as $\|P\| \to 0$ is
$$\int_a^b x\,dx = \frac{b^2 - a^2}{2}.$$
