---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 407 / book p. 393)"
rubric_files: []
has_diagram: false
---

## Problem

5. Find a curve of the form $y = a + (b/x)$ that best fits the data points $(1, 7), (3, 3), (6, 1)$ by making the substitution $X = 1/x$.

## Hint

Substituting $X = 1/x$ turns the model into the line $y = a + bX$, so fit a line to $(1, 7)$, $(1/3, 3)$, $(1/6, 1)$.

## Solution

With $X = 1/x$ the data become $(1, 7)$, $(1/3, 3)$, $(1/6, 1)$ and the model is the line $y = a + bX$. The normal equations are
$$\begin{aligned} 3a + \tfrac{3}{2}b &= 11 \\ \tfrac{3}{2}a + \tfrac{49}{36}b &= \tfrac{49}{6} \end{aligned}$$
whose solution is $a = 5/21$ and $b = 48/7$. Hence
$$y = \frac{5}{21} + \frac{48}{7x}.$$
