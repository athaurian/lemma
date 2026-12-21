---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.12 (Fractals)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1012"
question_number: 3
question_label: "3"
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
  - "The source figure is scanned fractal art (12 panels), so the diagram is a monochrome raster crop of the original page."
---

## Problem

Each of the 12 self-similar sets in Figure Ex-3 results from three similitudes with scale factor of $\frac{1}{2}$, and so all have Hausdorff dimension $\ln 3/\ln 2=1.584\ldots$. The rotation angles of the three similitudes are all multiples of $90^\circ$. Find these rotation angles for each set and express them as a triplet of integers $(n_1,n_2,n_3)$, where $n_i$ is the corresponding integer multiple of $90^\circ$ in the order upper right, lower left, lower right. For example, the first set (the Sierpinski triangle) generates the triplet $(0,0,0)$.

![Twelve Sierpinski-type sets, each built from three similitudes of scale one half](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q03-fig1-fallback.png)

## Hint

A similitude with rotation angle $n\cdot 90^\circ$ maps the whole set onto one of its three half-size copies. Compare the orientation of each copy with the orientation of the whole panel, one copy at a time.

## Solution

For each of the three copies (upper right, lower left, lower right), compare it with the whole panel. The copy is the whole panel scaled by $\frac{1}{2}$ and rotated counterclockwise by $n_i\cdot 90^\circ$. Reading the twelve panels left to right, top to bottom, the triplets are
$$(0,0,0),\ (1,0,0),\ (2,0,0),\ (3,0,0),\ (0,0,1),\ (0,0,2),$$
$$(1,2,0),\ (2,1,3),\ (2,0,1),\ (2,0,2),\ (2,2,0),\ (0,3,3).$$
For example, the second set has its upper-right copy rotated $90^\circ$ and the other two copies unrotated, and the eighth set has its three copies rotated $180^\circ$, $90^\circ$, and $270^\circ$ respectively.

## Rubric Notes

Official answer key: $(0,0,0)$, $(1,0,0)$, $(2,0,0)$, $(3,0,0)$, $(0,0,1)$, $(0,0,2)$, $(1,2,0)$, $(2,1,3)$, $(2,0,1)$, $(2,0,2)$, $(2,2,0)$, $(0,3,3)$.
