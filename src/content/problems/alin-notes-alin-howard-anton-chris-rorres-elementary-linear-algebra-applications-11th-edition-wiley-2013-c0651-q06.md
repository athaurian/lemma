---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.12 (Fractals)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1012"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-transformations"
  - "linear-systems"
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
    excerpt: "$T_2\\begin{bmatrix} x \\\\ y \\end{bmatrix}=\\begin{bmatrix} .85 & .04 \\\\ -.04 & .85 \\end{bmatrix}\\begin{bmatrix} x \\\\ y \\end{bmatrix}+\\begin{bmatrix} .075 \\\\ .180 \\end{bmatrix}$"
has_diagram: false
---

## Problem

Find the coordinates of the tip of the fern in Figure 10.12.22. [Hint: The transformation $T_2$ maps the tip of the fern to itself.]

## Hint

A fixed point of $T_2$ satisfies $\mathbf{x} = A\mathbf{x}+\mathbf{b}$, so solve $(I-A)\mathbf{x}=\mathbf{b}$.

## Solution

From Figure 10.12.22,
$$T_2\begin{bmatrix} x \\ y \end{bmatrix}=\begin{bmatrix} .85 & .04 \\ -.04 & .85 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}+\begin{bmatrix} .075 \\ .180 \end{bmatrix}.$$
The tip is a fixed point of $T_2$, so
$$\begin{bmatrix} x \\ y \end{bmatrix}=\begin{bmatrix} .85 & .04 \\ -.04 & .85 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}+\begin{bmatrix} .075 \\ .180 \end{bmatrix} \iff \begin{bmatrix} .15 & -.04 \\ .04 & .15 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}=\begin{bmatrix} .075 \\ .180 \end{bmatrix}.$$
The determinant is $.15^2+.04^2=.0241$, so
$$x=\frac{.15(.075)+.04(.180)}{.0241}=\frac{.01845}{.0241}\approx .7656, \qquad y=\frac{-.04(.075)+.15(.180)}{.0241}=\frac{.024}{.0241}\approx .9959.$$
Hence the tip is at approximately $(.766, .996)$.

## Rubric Notes

Official answer key: $(0.766, 0.996)$ rounded to three decimal places.
