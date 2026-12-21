---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q21.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Draw a figure that shows the image of the triangle with vertices $(0,0)$, $(1,0)$, and $(0.5,1)$ under multiplication by

$$A = \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}.$$

(b) Find a succession of shears, compressions, expansions, and reflections that produces the same image.

## Hint

For (a), apply $A$ to the three vertices. For (b), factor $A$ into elementary matrices, for example by row-reducing $A$ to the identity.

## Solution

(a) The vertices map to

$$(0,0) \mapsto (0,0), \qquad (1,0) \mapsto (1,1), \qquad (0.5,1) \mapsto (0.5 - 1, 0.5 + 1) = (-0.5, 1.5).$$

So the image is the triangle with vertices

$$(0,0), \quad (1,1), \quad (-0.5,1.5).$$

(b) Row-reduce $A$:

$$\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix} \xrightarrow{R_2 - R_1} \begin{bmatrix} 1 & -1 \\ 0 & 2 \end{bmatrix} \xrightarrow{\tfrac{1}{2}R_2} \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix} \xrightarrow{R_1 + R_2} \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$

The elementary matrices are

$$E_1 = \begin{bmatrix} 1 & 0 \\ -1 & 1 \end{bmatrix}, \qquad E_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1/2 \end{bmatrix}, \qquad E_3 = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix},$$

so $E_3 E_2 E_1 A = I$ and

$$A = E_1^{-1} E_2^{-1} E_3^{-1} = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}.$$

Reading from right to left, the succession is:

1. a shear in the $x$-direction by a factor $-1$
2. an expansion by a factor $2$ in the $y$-direction
3. a shear in the $y$-direction by a factor $1$

As a check, $(0.5,1)$ maps to $(-0.5,1)$, then to $(-0.5,2)$, then to $(-0.5,1.5)$, the same image as in (a).
