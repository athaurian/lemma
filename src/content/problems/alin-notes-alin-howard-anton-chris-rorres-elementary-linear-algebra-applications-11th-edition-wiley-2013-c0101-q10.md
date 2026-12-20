---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 109)"
rubric_files: []
has_diagram: false
---
## Problem

In Exercises 9-12, write a balanced equation for the given chemical reaction.

$$\mathrm{C_6H_{12}O_6} \rightarrow \mathrm{CO_2} + \mathrm{C_2H_5OH} \quad \text{(fermentation of sugar)}$$

## Hint

Let $x_1\,\mathrm{C_6H_{12}O_6} \rightarrow x_2\,\mathrm{CO_2} + x_3\,\mathrm{C_2H_5OH}$ and match carbon, hydrogen, and oxygen.

## Solution

With $x_1\,\mathrm{C_6H_{12}O_6} \rightarrow x_2\,\mathrm{CO_2} + x_3\,\mathrm{C_2H_5OH}$ the atom counts are

$$\begin{aligned} \text{C: } & 6x_1 = x_2 + 2x_3 \\ \text{H: } & 12x_1 = 6x_3 \\ \text{O: } & 6x_1 = 2x_2 + x_3 \end{aligned}$$

The hydrogen equation gives $x_3 = 2x_1$, then carbon gives $x_2 = 6x_1 - 4x_1 = 2x_1$, and the oxygen equation holds: $2(2x_1) + 2x_1 = 6x_1$. Taking $x_1 = 1$:

$$\mathrm{C_6H_{12}O_6} \rightarrow 2\,\mathrm{CO_2} + 2\,\mathrm{C_2H_5OH}.$$
