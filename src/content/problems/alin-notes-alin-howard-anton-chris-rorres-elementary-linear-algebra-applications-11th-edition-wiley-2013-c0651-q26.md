---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.13 (Chaos)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1013"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-transformations"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 665 / book p. 651)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 781, Answers to Exercises)"
---

## Problem

Find all 2-cycles of Arnold's cat map by finding all solutions of the equation
$$\begin{bmatrix} x_0 \\ y_0 \end{bmatrix}=\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}^{2}\begin{bmatrix} x_0 \\ y_0 \end{bmatrix} \bmod 1$$
with $0\le x_0<1$ and $0\le y_0<1$. [Hint: For appropriate nonnegative integers, $r$ and $s$, we can write
$$\begin{bmatrix} x_0 \\ y_0 \end{bmatrix}=\begin{bmatrix} 2 & 3 \\ 3 & 5 \end{bmatrix}\begin{bmatrix} x_0 \\ y_0 \end{bmatrix}-\begin{bmatrix} r \\ s \end{bmatrix}$$
for the preceding equation.]

## Hint

Solve $\begin{bmatrix} 1 & 3 \\ 3 & 4 \end{bmatrix}\begin{bmatrix} x_0 \\ y_0 \end{bmatrix}=\begin{bmatrix} r \\ s \end{bmatrix}$ with the determinant $-5$, keeping the solutions with $0\le x_0,y_0<1$ that are not fixed points.

## Solution

By the hint, with $C^{2}=\begin{bmatrix} 2 & 3 \\ 3 & 5 \end{bmatrix}$,
$$\begin{bmatrix} 1 & 3 \\ 3 & 4 \end{bmatrix}\begin{bmatrix} x_0 \\ y_0 \end{bmatrix}=\begin{bmatrix} r \\ s \end{bmatrix}.$$
The determinant is $4-9=-5$, so
$$\begin{bmatrix} x_0 \\ y_0 \end{bmatrix}=-\frac{1}{5}\begin{bmatrix} 4 & -3 \\ -3 & 1 \end{bmatrix}\begin{bmatrix} r \\ s \end{bmatrix}=\begin{bmatrix} (3s-4r)/5 \\ (3r-s)/5 \end{bmatrix}.$$
Requiring $0\le x_0,y_0<1$ with $r,s$ integers gives the nonzero solutions (in fifths)
$$\left(\frac{1}{5},\frac{3}{5}\right),\ \left(\frac{4}{5},\frac{2}{5}\right),\ \left(\frac{2}{5},\frac{1}{5}\right),\ \left(\frac{3}{5},\frac{4}{5}\right).$$
Under the cat map, $\left(\frac{1}{5},\frac{3}{5}\right)\mapsto\left(\frac{4}{5},\frac{2}{5}\right)\mapsto\left(\frac{1}{5},\frac{3}{5}\right)$ and $\left(\frac{2}{5},\frac{1}{5}\right)\mapsto\left(\frac{3}{5},\frac{4}{5}\right)\mapsto\left(\frac{2}{5},\frac{1}{5}\right)$, so there are two 2-cycles:
$$\left\{\left(\frac{1}{5},\frac{3}{5}\right),\left(\frac{4}{5},\frac{2}{5}\right)\right\} \quad\text{and}\quad \left\{\left(\frac{2}{5},\frac{1}{5}\right),\left(\frac{3}{5},\frac{4}{5}\right)\right\}.$$

## Rubric Notes

Official answer key: $\begin{bmatrix} 1/5 \\ 3/5 \end{bmatrix}$ and $\begin{bmatrix} 4/5 \\ 2/5 \end{bmatrix}$ form one 2-cycle, and $\begin{bmatrix} 2/5 \\ 1/5 \end{bmatrix}$ and $\begin{bmatrix} 3/5 \\ 4/5 \end{bmatrix}$ form another 2-cycle.
