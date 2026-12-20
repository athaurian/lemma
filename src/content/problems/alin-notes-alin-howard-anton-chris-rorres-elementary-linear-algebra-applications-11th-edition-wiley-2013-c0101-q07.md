---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 7
question_label: "7"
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

![Circuit with two 10 V sources, four 20 ohm resistors and labeled currents I1 to I6](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q07-fig1-fallback.png)

## Hint

Find the outer-loop current first, then notice which branches join points at the same potential.

## Solution

Following the outer loop, the two $10$ V sources drive current in the same sense, and the outer loop contains two $20\Omega$ resistors in series:

$$10 + 10 = (20 + 20)I \quad \Longrightarrow \quad I = 0.5\text{ A}.$$

So $I_1 = I_4 = I_5 = I_6 = 0.5$ A.

For the inner branches, take the bottom-middle node as $0$ V. The left source fixes the top-left node at $10$ V, and the right source fixes the bottom-right node at $10$ V. Kirchhoff's current law at the supernode formed by the top-middle and top-right nodes gives

$$\frac{V - 10}{20} + \frac{V}{20} + \frac{V}{20} + \frac{V + 10}{20} = 0 \quad \Longrightarrow \quad V = 0.$$

Hence the top-middle node and both inner vertical branches are at $0$ V, the same as the bottom rail, so

$$I_2 = I_3 = 0\text{ A}.$$

## Rubric Notes

Official answer key: $I_1 = I_4 = I_5 = I_6 = 0.5\text{A}$, $I_2 = I_3 = 0\text{A}$.
