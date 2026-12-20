---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 108)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 747, Answers to Exercises)"
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is scanned line art, so the diagram is a monochrome raster crop of the original page (no TikZ source exists)."
---
## Problem

In Exercises 5-8, analyze the given electrical circuits by finding the unknown currents.

![Circuit with a 2 ohm left branch, a 2 ohm middle branch, a 4 ohm right branch, an 8 V source on top and a 6 V source at the bottom](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q05-fig1-fallback.png)

## Hint

Use Kirchhoff's current law at the top junction and Kirchhoff's voltage law around the left and right loops.

## Solution

At the top junction the current $I_3$ enters and $I_1$, $I_2$ leave:

$$I_3 = I_1 + I_2.$$

Around the left loop (clockwise), the $2\Omega$ drops, the middle $2\Omega$ drop, and the bottom $6$ V source give

$$2I_1 - 2I_2 - 6 = 0 \quad \Longrightarrow \quad I_1 - I_2 = 3.$$

Around the right loop (clockwise), the top $8$ V source, the $4\Omega$ branch (current $I_3$ is upward) and the middle branch give

$$-8 + 4I_3 + 2I_2 = 0 \quad \Longrightarrow \quad 2I_3 + I_2 = 4.$$

Substituting $I_3 = I_1 + I_2$ into the last equation gives $2I_1 + 3I_2 = 4$. Together with $I_1 = 3 + I_2$:

$$6 + 2I_2 + 3I_2 = 4 \quad \Longrightarrow \quad I_2 = -\frac{2}{5} = -0.4\text{ A}.$$

Then $I_1 = 2.6$ A and $I_3 = 2.2$ A. The negative sign of $I_2$ means its actual direction is opposite to the arrow.

## Rubric Notes

Official answer key: $I_1 = 2.6\text{A}$, $I_2 = -0.4\text{A}$, $I_3 = 2.2\text{A}$.
