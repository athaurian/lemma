---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 407 / book p. 393)"
rubric_files: []
has_diagram: false
---

## Problem

6. Find a curve of the form $y = a + b\sqrt{x}$ that best fits the data points $(3, 1.5), (7, 2.5), (10, 3)$ by making the substitution $X = \sqrt{x}$. Show that the result is reasonable by graphing the fitted curve and plotting the data in the same coordinate system.

## Hint

With $X = \sqrt{x}$ the model is a line $y = a + bX$. Fit it to $( \sqrt{3}, 1.5)$, $(\sqrt{7}, 2.5)$, $(\sqrt{10}, 3)$.

## Solution

Put $X = \sqrt{x}$. The data become $(\sqrt{3}, 3/2)$, $(\sqrt{7}, 5/2)$, $(\sqrt{10}, 3)$ and the model is the line $y = a + bX$. Solving the normal equations gives
$$a \approx -0.3159, \qquad b \approx 1.0541,$$
so
$$y \approx -0.3159 + 1.0541\sqrt{x}.$$
The fitted curve is increasing and concave down, in agreement with the three data points, which rise quickly at first and then more slowly.
