---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.6 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex66"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q28.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

3. (a) Find the least squares approximation of $x$ over the interval $[0, 1]$ by a function of the form $a + be^x$.
(b) Find the mean square error of the approximation.

## Hint

The basis is $\{1, e^x\}$ with $\langle f, g\rangle = \int_0^1 fg\,dx$. Solve the normal equations, then use $\text{MSE} = \|x\|^2 - \langle x, g\rangle$.

## Solution

(a) The Gram matrix and right side are
$$\begin{bmatrix} \langle 1,1\rangle & \langle 1,e^x\rangle \\ \langle e^x,1\rangle & \langle e^x,e^x\rangle \end{bmatrix} = \begin{bmatrix} 1 & e-1 \\ e-1 & \frac{e^2-1}{2} \end{bmatrix}, \qquad \begin{bmatrix} \langle x,1\rangle \\ \langle x,e^x\rangle \end{bmatrix} = \begin{bmatrix} 1/2 \\ 1 \end{bmatrix}.$$
Solving gives $b = \frac{1}{e-1}$ and $a = -\frac{1}{2}$, so
$$g(x) = -\frac{1}{2} + \frac{e^x}{e-1}.$$
(b) Since $g$ is the orthogonal projection of $x$,
$$\text{MSE} = \|x\|^2 - \langle x,g\rangle = \frac{1}{3} - \left(-\frac{1}{4} + \frac{1}{e-1}\right) = \frac{7}{12} - \frac{1}{e-1} \approx 0.00136.$$
