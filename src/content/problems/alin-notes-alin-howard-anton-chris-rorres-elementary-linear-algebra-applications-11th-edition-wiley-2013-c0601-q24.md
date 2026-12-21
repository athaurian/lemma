---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.10 (Equilibrium Temperature Distributions)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1010"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q24.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 625 / book p. 611)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Figure Ex-1 was transcribed into text: a 2x2 grid of mesh points with boundary temperatures 0 on the left, 1 on the right, 0 above the left column, 1 above the right column, 0 below the left column, and 1 below the right column."
---

## Problem

A plate in the form of a circular disk has boundary temperatures of $0^\circ$ on the left of its circumference and $1^\circ$ on the right half of its circumference. A net with four interior mesh points is overlaid on the disk (see Figure Ex-1).

(a) Using the discrete mean-value property, write the $4 \times 4$ linear system $t = Mt + b$ that determines the approximate temperatures at the four interior mesh points.

(b) Solve the linear system in part (a).

(c) Use the Jacobi iteration scheme with $t^{(0)} = 0$ to generate the iterates $t^{(1)}$, $t^{(2)}$, $t^{(3)}$, $t^{(4)}$, and $t^{(5)}$ for the linear system in part (a). What is the "error vector" $t^{(5)} - t$, where $t$ is the solution found in part (b)?

(d) By certain advanced methods, it can be determined that the exact temperatures to four decimal places at the four mesh points are $t_1 = t_3 = .2871$ and $t_2 = t_4 = .7129$. What are the percentage errors in the values found in part (b)?

In Figure Ex-1 the four mesh points form a $2 \times 2$ grid: $t_1$ (top left), $t_2$ (top right), $t_3$ (bottom left), $t_4$ (bottom right). The boundary temperature adjacent to each mesh point is $0$ on the left, $1$ on the right, $0$ above the left column, $1$ above the right column, $0$ below the left column, and $1$ below the right column.

## Hint

Each interior temperature is the average of its four neighbors, with boundary temperatures counted as neighbors. Write the four equations and collect the unknowns on the left.

## Solution

**(a)** Applying the discrete mean-value property at each mesh point,
$$\begin{aligned} t_1 &= \tfrac{1}{4}(t_2 + t_3 + 0 + 0) \\ t_2 &= \tfrac{1}{4}(t_1 + t_4 + 1 + 1) \\ t_3 &= \tfrac{1}{4}(t_1 + t_4 + 0 + 0) \\ t_4 &= \tfrac{1}{4}(t_3 + t_2 + 1 + 1) \end{aligned}$$
so
$$M = \frac{1}{4}\begin{bmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 1 & 0 \end{bmatrix}, \qquad b = \begin{bmatrix} 0 \\ 1/2 \\ 0 \\ 1/2 \end{bmatrix}, \qquad t = \begin{bmatrix} t_1 \\ t_2 \\ t_3 \\ t_4 \end{bmatrix}.$$

**(b)** Solving $(I - M)t = b$:
$$t = \begin{bmatrix} 1/4 \\ 3/4 \\ 1/4 \\ 3/4 \end{bmatrix} = \begin{bmatrix} .25 \\ .75 \\ .25 \\ .75 \end{bmatrix}.$$
By symmetry $t_1 = t_3$ and $t_2 = t_4$: $t_1 = \frac14(t_1 + t_2)$ gives $t_2 = 3t_1$, and $t_2 = \frac14(t_1 + t_4 + 2) = \frac14(4t_1 + 2)$ gives $3t_1 = t_1 + \frac12$, so $t_1 = \frac14$.

**(c)** Jacobi iteration is $t^{(k+1)} = Mt^{(k)} + b$ starting from $t^{(0)} = 0$:
$$t^{(1)} = \begin{bmatrix} 0 \\ 1/2 \\ 0 \\ 1/2 \end{bmatrix}, \quad t^{(2)} = \begin{bmatrix} 1/8 \\ 5/8 \\ 1/8 \\ 5/8 \end{bmatrix}, \quad t^{(3)} = \begin{bmatrix} 3/16 \\ 11/16 \\ 3/16 \\ 11/16 \end{bmatrix}, \quad t^{(4)} = \begin{bmatrix} 7/32 \\ 23/32 \\ 7/32 \\ 23/32 \end{bmatrix}, \quad t^{(5)} = \begin{bmatrix} 15/64 \\ 47/64 \\ 15/64 \\ 47/64 \end{bmatrix}.$$
The error vector is
$$t^{(5)} - t = \begin{bmatrix} 15/64 - 16/64 \\ 47/64 - 48/64 \\ \vdots \end{bmatrix} = \begin{bmatrix} -1/64 \\ -1/64 \\ -1/64 \\ -1/64 \end{bmatrix} \approx \begin{bmatrix} -.0156 \\ -.0156 \\ -.0156 \\ -.0156 \end{bmatrix}.$$

**(d)** For $t_1 = t_3$:
$$\frac{|.25 - .2871|}{.2871} \approx 12.92\%,$$
and for $t_2 = t_4$:
$$\frac{|.75 - .7129|}{.7129} \approx 5.20\%.$$
The coarse mesh underestimates the hot side and overestimates the cool side, with the larger relative error on the cool side.
