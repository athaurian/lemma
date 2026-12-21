---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.12 (Fractals)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1012"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 651 / book p. 637)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 779, Answers to Exercises)"
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is scanned fractal art carrying the printed size annotations, so the diagram is a monochrome raster crop of the original page."
---

## Problem

The self-similar set in Figure Ex-1 has the sizes indicated. Given that its lower left corner is situated at the origin of the $xy$-plane, find the similitudes that determine the set. What is its Hausdorff dimension? Is it a fractal?

![Self-similar set made of four squares of side 12/25 placed at the corners of the unit square, with gaps of 1/25 between them](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q01-fig1-fallback.png)

## Hint

The figure repeats itself in four corner copies. Read the side of one copy and the offset between copies from the printed sizes, then use $k s^{d} = 1$ for the dimension.

## Solution

The set consists of four congruent copies of itself, one at each corner of the unit square. The printed sizes show that each copy has side $12/25$ and that the gap between neighbouring copies is $1/25$, since
$$\frac{12}{25}+\frac{1}{25}+\frac{12}{25}=1.$$
Hence the four similitudes are
$$T_i\begin{bmatrix} x \\ y \end{bmatrix}=\frac{12}{25}\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}+\begin{bmatrix} e_i \\ f_i \end{bmatrix},\qquad i=1,2,3,4,$$
where
$$\begin{bmatrix} e_i \\ f_i \end{bmatrix}\text{ is one of }\begin{bmatrix} 0 \\ 0 \end{bmatrix},\ \begin{bmatrix} 13/25 \\ 0 \end{bmatrix},\ \begin{bmatrix} 0 \\ 13/25 \end{bmatrix},\ \begin{bmatrix} 13/25 \\ 13/25 \end{bmatrix}.$$
Here $k=4$ and $s=12/25$, and the four images are nonoverlapping, so Equation (2) gives $4\left(\frac{12}{25}\right)^{d}=1$ and
$$d_H(S)=\frac{\ln 4}{\ln(25/12)}=\frac{2\ln 2}{2\ln 5-\ln 3-\ln 4}\approx 1.888.$$
The set is a fractal: it is totally disconnected (its topological dimension is $0$), while its Hausdorff dimension is $1.888\ldots$.

## Rubric Notes

Official answer key: $T_i\begin{bmatrix} x \\ y \end{bmatrix}=\frac{12}{25}\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}+\begin{bmatrix} e_i \\ f_i \end{bmatrix}$, $i=1,2,3,4$, where the four values of $\begin{bmatrix} e_i \\ f_i \end{bmatrix}$ are $\begin{bmatrix} 0 \\ 0 \end{bmatrix}$, $\begin{bmatrix} 13/25 \\ 0 \end{bmatrix}$, $\begin{bmatrix} 0 \\ 13/25 \end{bmatrix}$, and $\begin{bmatrix} 13/25 \\ 13/25 \end{bmatrix}$. The key also gives $d_H(S)=\ln(4)/\ln(25/12)=1.888\ldots$
