---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q50"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q50.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 37 / book p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the linear system by any method.

$$\begin{aligned} Z_3 + Z_4 + Z_5 &= 0 \\ -Z_1 - Z_2 + 2Z_3 - 3Z_4 + Z_5 &= 0 \\ Z_1 + Z_2 - 2Z_3 - Z_5 &= 0 \\ 2Z_1 + 2Z_2 - Z_3 + Z_5 &= 0 \end{aligned}$$

## Hint

The first equation gives $Z_3$, and the third gives $Z_1 + Z_2$ directly. Combine them before substituting into the rest.

## Solution

From the first equation $Z_3 = -Z_4 - Z_5$, and the third gives $Z_1 + Z_2 = 2Z_3 + Z_5 = -2Z_4 - Z_5$. Substituting into the second:
$$-(-2Z_4 - Z_5) + 2(-Z_4 - Z_5) - 3Z_4 + Z_5 = -3Z_4 = 0,$$
so $Z_4 = 0$ and $Z_3 = -Z_5$, $Z_1 + Z_2 = -Z_5$. The fourth equation becomes $2(-Z_5) + Z_5 + Z_5 = 0$, which holds. With $Z_2 = s$ and $Z_5 = t$:
$$Z_1 = -s - t, \quad Z_2 = s, \quad Z_3 = -t, \quad Z_4 = 0, \quad Z_5 = t.$$