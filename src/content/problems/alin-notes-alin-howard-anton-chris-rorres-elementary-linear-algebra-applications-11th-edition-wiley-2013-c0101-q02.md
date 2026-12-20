---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 108)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is scanned line art, so the diagram is a monochrome raster crop of the original page (no TikZ source exists)."
---
## Problem

The accompanying figure shows known flow rates of hydrocarbons into and out of a network of pipes at an oil refinery.

(a) Set up a linear system whose solution provides the unknown flow rates.

(b) Solve the system for the unknown flow rates.

(c) Find the flow rates and directions of flow if $x_4 = 50$ and $x_6 = 0$.

![Pipe network with flows x1 to x6 and known rates 200, 150, 25, 200 and 175](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q02-fig1-fallback.png)

## Hint

Write one conservation equation per node, with flows entering equal to flows leaving.

## Solution

(a) At the nodes top-left, top-right, bottom-left, bottom-right and far-right:

$$\begin{aligned} x_1 + x_3 &= 200 \\ x_4 + x_5 &= 150 + x_3 \\ x_2 &= 25 + x_1 \\ x_6 + 175 &= x_2 + x_4 \\ x_5 + x_6 &= 200 \end{aligned}$$

(b) Solving by substitution, with $x_3$ and $x_4$ free:

$$\begin{aligned} x_1 &= 200 - x_3 \\ x_2 &= 225 - x_3 \\ x_5 &= 150 + x_3 - x_4 \\ x_6 &= 50 - x_3 + x_4 \end{aligned}$$

The equation at the bottom-right node is then satisfied automatically, so the system has two free parameters.

(c) Substituting $x_4 = 50$ and $x_6 = 0$ gives $0 = 50 - x_3 + 50$, hence $x_3 = 100$ and

$$x_1 = 100, \quad x_2 = 125, \quad x_5 = 200, \quad x_6 = 0.$$

All values are nonnegative, so every flow runs in the direction drawn. The branch $x_6$ carries no flow.
