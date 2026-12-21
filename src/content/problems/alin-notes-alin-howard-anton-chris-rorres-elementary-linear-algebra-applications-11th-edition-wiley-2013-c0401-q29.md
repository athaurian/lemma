---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.6 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex66"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q29.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

4. (a) Find the least squares approximation of $e^x$ over the interval $[0, 1]$ by a polynomial of the form $a_0 + a_1x$.
(b) Find the mean square error of the approximation.

## Hint

Solve the normal equations with the standard basis $\{1, x\}$ on $[0,1]$, then use $\text{MSE} = \|e^x\|^2 - \langle e^x, g\rangle$.

## Solution

(a) With $\langle f,g\rangle = \int_0^1 fg\,dx$,
$$\begin{bmatrix} 1 & 1/2 \\ 1/2 & 1/3 \end{bmatrix}\begin{bmatrix} a_0 \\ a_1 \end{bmatrix} = \begin{bmatrix} e-1 \\ 1 \end{bmatrix}.$$
The solution is $a_1 = 6(3-e)$ and $a_0 = 4e-10$, so
$$g(x) = (4e-10) + 6(3-e)x.$$
(b) The mean square error is
$$\text{MSE} = \|e^x\|^2 - \langle e^x,g\rangle = \frac{e^2-1}{2} - (4e^2 - 20e + 28) = \frac{-7e^2+40e-57}{2} \approx 0.0040.$$
