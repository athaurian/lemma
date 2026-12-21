---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.12 (Fractals)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1012"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 652 / book p. 638)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 780, Answers to Exercises)"
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is scanned fractal art (four panels), so the diagram is a monochrome raster crop of the original page."
---

## Problem

For each of the self-similar sets in Figure Ex-4, find: (i) the scale factor $s$ of the similitudes describing the set; (ii) the rotation angles $\theta$ of all similitudes describing the set (all rotation angles are multiples of $90^\circ$); and (iii) the Hausdorff dimension of the set. Which of the sets are fractals and why?

![Four self-similar sets labelled (a) to (d)](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q04-fig1-fallback.png)

## Hint

Count the congruent copies of the whole set in each panel and measure one copy against the panel to get $s$. Then use $k s^{d}=1$, and compare each copy's orientation with the whole to get its rotation.

## Solution

(a) The set is made of $k=7$ copies with $s=1/3$, and all rotation angles are $0^\circ$. Hence
$$d_H(S)=\frac{\ln 7}{\ln 3}\approx 1.771.$$
(b) There are $k=3$ copies with $s=1/2$, all rotated by $180^\circ$, so
$$d_H(S)=\frac{\ln 3}{\ln 2}\approx 1.584.$$
(c) There are $k=3$ copies with $s=1/2$: the top copy is rotated $90^\circ$, the lower-left copy $180^\circ$, and the lower-right copy $180^\circ$. Again
$$d_H(S)=\frac{\ln 3}{\ln 2}\approx 1.584.$$
(d) There are $k=3$ copies with $s=1/2$: the upper-left copy is rotated $90^\circ$, the upper-right copy $180^\circ$, and the lower-right copy $180^\circ$. Again
$$d_H(S)=\frac{\ln 3}{\ln 2}\approx 1.584.$$
All four sets are fractals. A topological dimension is always an integer, and the Hausdorff dimensions computed above ($1.771\ldots$ and $1.584\ldots$) are not integers, so in each case the Hausdorff dimension differs from the topological dimension.

## Rubric Notes

Official answer key:

(a) (i) $s=1/3$. (ii) All rotation angles are $0^\circ$. (iii) $d_H(S)=\ln(7)/\ln(3)=1.771\ldots$. This set is a fractal.

(b) (i) $s=1/2$. (ii) All rotation angles are $180^\circ$. (iii) $d_H(S)=\ln(3)/\ln(2)=1.584\ldots$. This set is a fractal.

(c) (i) $s=1/2$. (ii) Rotation angles: $90^\circ$ (top), $180^\circ$ (lower left), $180^\circ$ (lower right). (iii) $d_H(S)=\ln(3)/\ln(2)=1.584\ldots$. This set is a fractal.

(d) (i) $s=1/2$. (ii) Rotation angles: $90^\circ$ (upper left), $180^\circ$ (upper right), $180^\circ$ (lower right). (iii) $d_H(S)=\ln(3)/\ln(2)=1.584\ldots$. This set is a fractal.
