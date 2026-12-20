---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 0
question_label: "T3"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 109)"
rubric_files: []
has_diagram: false
---
## Problem

T3. Use the method of Example 5 to balance the chemical equation

$$\mathrm{Fe_2O_3} + \mathrm{Al} \rightarrow \mathrm{Al_2O_3} + \mathrm{Fe}$$

(Fe = iron, Al = aluminum, O = oxygen)

## Hint

Set $x_1\,\mathrm{Fe_2O_3} + x_2\,\mathrm{Al} \rightarrow x_3\,\mathrm{Al_2O_3} + x_4\,\mathrm{Fe}$ and count each element.

## Solution

Let

$$x_1\,\mathrm{Fe_2O_3} + x_2\,\mathrm{Al} \rightarrow x_3\,\mathrm{Al_2O_3} + x_4\,\mathrm{Fe}.$$

Counting atoms:

$$\begin{aligned} \text{Fe: } & 2x_1 = x_4 \\ \text{O: } & 3x_1 = 3x_3 \\ \text{Al: } & x_2 = 2x_3 \end{aligned}$$

With $x_1 = 1$: $x_3 = 1$, $x_4 = 2$, $x_2 = 2$. Hence

$$\mathrm{Fe_2O_3} + 2\,\mathrm{Al} \rightarrow \mathrm{Al_2O_3} + 2\,\mathrm{Fe}.$$
