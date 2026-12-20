---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 109)"
rubric_files: []
has_diagram: false
---
## Problem

In Exercises 9-12, write a balanced equation for the given chemical reaction.

$$\mathrm{CO_2} + \mathrm{H_2O} \rightarrow \mathrm{C_6H_{12}O_6} + \mathrm{O_2} \quad \text{(photosynthesis)}$$

## Hint

Balance carbon first, then hydrogen, and finish with oxygen.

## Solution

Write

$$x_1\,\mathrm{CO_2} + x_2\,\mathrm{H_2O} \rightarrow x_3\,\mathrm{C_6H_{12}O_6} + x_4\,\mathrm{O_2}.$$

Then

$$\begin{aligned} \text{C: } & x_1 = 6x_3 \\ \text{H: } & 2x_2 = 12x_3 \\ \text{O: } & 2x_1 + x_2 = 6x_3 + 2x_4 \end{aligned}$$

Taking $x_3 = 1$ gives $x_1 = 6$ and $x_2 = 6$. The oxygen equation then gives $12 + 6 = 6 + 2x_4$, so $x_4 = 6$:

$$6\,\mathrm{CO_2} + 6\,\mathrm{H_2O} \rightarrow \mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2}.$$
