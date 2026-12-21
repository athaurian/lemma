---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.12 (Fractals)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1012"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 651 / book p. 637)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 780, Answers to Exercises)"
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is scanned fractal art, so the diagram is a monochrome raster crop of the original page."
---

## Problem

Find the Hausdorff dimension of the self-similar set shown in Figure Ex-2. Use a ruler to measure the figure and determine an approximate value of the scale factor $s$. What are the rotation angles of the similitudes determining this set?

![Self-similar set made of four rotated copies arranged in a two-by-two array](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q02-fig1-fallback.png)

## Hint

The set is built from four copies, so $k=4$. Measure the side of one copy against the side of the whole set to get $s$, then compare the orientation of each copy with the orientation of the whole.

## Solution

The figure consists of four copies of itself arranged in a $2\times 2$ array. Measuring one copy against the whole gives $s\approx 0.47$. With $k=4$ copies and scale factor $s$,
$$d_H(S)=\frac{\ln 4}{\ln(1/s)}\approx\frac{\ln 4}{\ln(1/0.47)}\approx 1.8.$$
Matching each copy to the whole set (the copies are congruent to the whole up to a rotation) gives the rotation angles
$$0^\circ\ \text{(upper left)},\quad 90^\circ\ \text{(upper right)},\quad 180^\circ\ \text{(lower left)},\quad 180^\circ\ \text{(lower right)}.$$

## Rubric Notes

Official answer key: $s\approx .47$ and $d_H(S)=\ln(4)/\ln(1/.47)\approx 1.8\ldots$. Rotation angles: $0^\circ$ (upper left), $90^\circ$ (upper right), $180^\circ$ (lower left), $180^\circ$ (lower right).
