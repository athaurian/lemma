---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q228"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 228
question_label: "Sample Test Problem 19"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q228.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

If $f(u,v)=u/v$, $u=x^{2}-3y+4z$, and $v=xyz$, find $f_x$, $f_y$, and $f_z$ in terms of $x$, $y$, and $z$.

## Hint

Substitute first: $\frac{u}{v}=\frac{x^{2}-3y+4z}{xyz}=\frac{x}{yz}-\frac{3}{xz}+\frac{4}{xy}$, then differentiate.

## Solution

$$\frac{u}{v}=\frac{x^{2}-3y+4z}{xyz}=\frac{x}{yz}-\frac{3}{xz}+\frac{4}{xy}.$$
Differentiating term by term,
$$f_x=\frac{1}{yz}+\frac{3}{x^{2}z}-\frac{4}{x^{2}y},$$
$$f_y=-\frac{x}{y^{2}z}-\frac{4}{xy^{2}},$$
$$f_z=-\frac{x}{yz^{2}}+\frac{3}{xz^{2}}.$$
