---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q44.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 358 / book p. 344)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Solve the system
$$y_1' = y_1 + 3y_2$$
$$y_2' = 2y_1 + 4y_2$$

(b) Find the solution satisfying the initial conditions $y_1(0) = 5$ and $y_2(0) = 6$.

## Hint

Write the system as $\mathbf{y}' = C\mathbf{y}$ with $C = \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix}$, find the eigenvalues and eigenvectors of $C$, and use the initial conditions to fix the constants.

## Solution

(a) The system is $\mathbf{y}' = C\mathbf{y}$ with $C = \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix}$. The characteristic polynomial is
$$\det(\lambda I - C) = (\lambda - 1)(\lambda - 4) - 6 = \lambda^2 - 5\lambda - 2,$$
so the eigenvalues are
$$\lambda_1 = \frac{5 + \sqrt{33}}{2}, \qquad \lambda_2 = \frac{5 - \sqrt{33}}{2}.$$
For an eigenvalue $\lambda$ a corresponding eigenvector is $\mathbf{v} = \begin{bmatrix} 3 \\ \lambda - 1 \end{bmatrix}$, since $(1 - \lambda) \cdot 3 + 3(\lambda - 1) = 0$. Hence
$$\mathbf{y}(t) = c_1e^{\lambda_1 t}\begin{bmatrix} 3 \\ \lambda_1 - 1 \end{bmatrix} + c_2e^{\lambda_2 t}\begin{bmatrix} 3 \\ \lambda_2 - 1 \end{bmatrix}.$$

(b) The initial conditions give
$$3c_1 + 3c_2 = 5, \qquad (\lambda_1 - 1)c_1 + (\lambda_2 - 1)c_2 = 6.$$
The first equation gives $c_1 + c_2 = \frac{5}{3}$. Using $\lambda_1 - 1 = \frac{3 + \sqrt{33}}{2}$ and $\lambda_2 - 1 = \frac{3 - \sqrt{33}}{2}$, the second equation becomes
$$\frac{3}{2}(c_1 + c_2) + \frac{\sqrt{33}}{2}(c_1 - c_2) = 6 \implies \frac{5}{2} + \frac{\sqrt{33}}{2}(c_1 - c_2) = 6 \implies c_1 - c_2 = \frac{7}{\sqrt{33}}.$$
Therefore
$$c_1 = \frac{5}{6} + \frac{7\sqrt{33}}{66}, \qquad c_2 = \frac{5}{6} - \frac{7\sqrt{33}}{66},$$
and the solution is
$$\mathbf{y}(t) = \left(\frac{5}{6} + \frac{7\sqrt{33}}{66}\right)e^{\lambda_1 t}\begin{bmatrix} 3 \\ \frac{3 + \sqrt{33}}{2} \end{bmatrix} + \left(\frac{5}{6} - \frac{7\sqrt{33}}{66}\right)e^{\lambda_2 t}\begin{bmatrix} 3 \\ \frac{3 - \sqrt{33}}{2} \end{bmatrix}.$$
