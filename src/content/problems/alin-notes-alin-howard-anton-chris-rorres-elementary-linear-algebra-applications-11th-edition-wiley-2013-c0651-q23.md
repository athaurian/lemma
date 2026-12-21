---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.13 (Chaos)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1013"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 665 / book p. 651)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 781, Answers to Exercises)"
---

## Problem

Show that the unit square $S$ can be partitioned into four triangular regions on each of which Arnold's cat map is a transformation of the form
$$\begin{bmatrix} x \\ y \end{bmatrix}\to\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}+\begin{bmatrix} a \\ b \end{bmatrix}$$
where $a$ and $b$ need not be the same for each region. [Hint: Find the regions in $S$ that map onto the four shaded regions of the parallelogram in Figure 10.13.1d.]

## Hint

For $\mathbf{x}=(x,y)\in S$, the vector $C\mathbf{x}=(x+y,\,x+2y)$ lies in the parallelogram with corners $(0,0)$, $(1,1)$, $(2,3)$, $(1,2)$. The offset is minus the integer part of $C\mathbf{x}$, so the regions are cut out by the lines $x+y=1$, $x+2y=1$, and $x+2y=2$.

## Solution

The cat map sends $\mathbf{x}$ to $C\mathbf{x} \bmod 1=C\mathbf{x}-\lfloor C\mathbf{x}\rfloor$, so on each region where $\lfloor C\mathbf{x}\rfloor$ is constant the map has the required affine form with $(a,b)=-\lfloor C\mathbf{x}\rfloor$.

For $(x,y)\in S$ the coordinates of $C\mathbf{x}$ satisfy $0\le x+y<2$ and $0\le x+2y<3$. The lines $x+y=1$, $x+2y=1$, and $x+2y=2$ cut $S$ into four triangles:

- Region I (below both lines, vertices $(0,0)$, $(1,0)$, $(0,1/2)$): $\lfloor C\mathbf{x}\rfloor=(0,0)$, so $(a,b)=(0,0)$.
- Region II (vertices $(0,1/2)$, $(0,1)$, $(1,0)$): $\lfloor C\mathbf{x}\rfloor=(0,1)$, so $(a,b)=(0,-1)$.
- Region III (vertices $(0,1)$, $(1,0)$, $(1,1/2)$): $\lfloor C\mathbf{x}\rfloor=(1,1)$, so $(a,b)=(-1,-1)$.
- Region IV (vertices $(0,1)$, $(1,1/2)$, $(1,1)$): $\lfloor C\mathbf{x}\rfloor=(1,2)$, so $(a,b)=(-1,-2)$.

Each triangle is mapped affinely onto one of the four shaded pieces of the parallelogram in Figure 10.13.1d, and the pieces reassemble into $S$.

## Rubric Notes

Official answer key (regions of $S$ shown in the key's figure):

In region I: $\begin{bmatrix} a \\ b \end{bmatrix}=\begin{bmatrix} 0 \\ 0 \end{bmatrix}$, in region II: $\begin{bmatrix} a \\ b \end{bmatrix}=\begin{bmatrix} 0 \\ -1 \end{bmatrix}$, in region III: $\begin{bmatrix} a \\ b \end{bmatrix}=\begin{bmatrix} -1 \\ -1 \end{bmatrix}$, in region IV: $\begin{bmatrix} a \\ b \end{bmatrix}=\begin{bmatrix} -1 \\ -2 \end{bmatrix}$.
