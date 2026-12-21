---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.12 (Fractals)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1012"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 652 / book p. 638)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 780, Answers to Exercises)"
references:
  - kind: figure
    label: "Figure 10.12.22"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 650
    excerpt: "$T_1\\begin{bmatrix} x \\\\ y \\end{bmatrix}=\\begin{bmatrix} .20 & -.26 \\\\ .23 & .22 \\end{bmatrix}\\begin{bmatrix} x \\\\ y \\end{bmatrix}+\\begin{bmatrix} .400 \\\\ .045 \\end{bmatrix}$, $T_2\\begin{bmatrix} x \\\\ y \\end{bmatrix}=\\begin{bmatrix} .85 & .04 \\\\ -.04 & .85 \\end{bmatrix}\\begin{bmatrix} x \\\\ y \\end{bmatrix}+\\begin{bmatrix} .075 \\\\ .180 \\end{bmatrix}$, $T_3\\begin{bmatrix} x \\\\ y \\end{bmatrix}=\\begin{bmatrix} 0 & 0 \\\\ 0 & .16 \\end{bmatrix}\\begin{bmatrix} x \\\\ y \\end{bmatrix}+\\begin{bmatrix} .50 \\\\ 0 \\end{bmatrix}$, $T_4\\begin{bmatrix} x \\\\ y \\end{bmatrix}=\\begin{bmatrix} -.15 & .28 \\\\ .26 & .24 \\end{bmatrix}\\begin{bmatrix} x \\\\ y \\end{bmatrix}+\\begin{bmatrix} .575 \\\\ -.086 \\end{bmatrix}$"
has_diagram: false
---

## Problem

Show that of the four affine transformations shown in Figure 10.12.22, only the transformation $T_2$ is a similitude. Determine its scale factor $s$ and rotation angle $\theta$.

## Hint

A similitude is an affine transformation whose matrix part is a scalar multiple of an orthogonal matrix. Equivalently, its two columns have equal length and are perpendicular.

## Solution

The four transformations are
$$T_1 = \begin{bmatrix} .20 & -.26 \\ .23 & .22 \end{bmatrix}\mathbf{x} + \begin{bmatrix} .400 \\ .045 \end{bmatrix}, \qquad T_2 = \begin{bmatrix} .85 & .04 \\ -.04 & .85 \end{bmatrix}\mathbf{x} + \begin{bmatrix} .075 \\ .180 \end{bmatrix},$$
$$T_3 = \begin{bmatrix} 0 & 0 \\ 0 & .16 \end{bmatrix}\mathbf{x} + \begin{bmatrix} .50 \\ 0 \end{bmatrix}, \qquad T_4 = \begin{bmatrix} -.15 & .28 \\ .26 & .24 \end{bmatrix}\mathbf{x} + \begin{bmatrix} .575 \\ -.086 \end{bmatrix}.$$
For $T_1$ the columns $(.20,.23)$ and $(-.26,.22)$ have lengths $\sqrt{.0929}\approx .305$ and $\sqrt{.116}\approx .341$, so lengths are not preserved and $T_1$ is not a similitude. For $T_2$,
$$\begin{bmatrix} .85 & -.04 \\ .04 & .85 \end{bmatrix}\begin{bmatrix} .85 & .04 \\ -.04 & .85 \end{bmatrix} = (.85^2+.04^2)\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = .7241\,I,$$
so $T_2$ is a similitude with
$$s=\sqrt{.7241}\approx .8509, \qquad \theta=\arctan\frac{-.04}{.85}\approx -2.69^\circ.$$
For $T_3$ the matrix part is singular (its columns are $(0,0)$ and $(0,.16)$), and for $T_4$ the columns $(-.15,.26)$ and $(.28,.24)$ again have different lengths ($\approx .300$ and $\approx .369$). Hence only $T_2$ is a similitude.

## Rubric Notes

Official answer key: $s=.8509\ldots$, $\theta=-2.69^\circ\ldots$
