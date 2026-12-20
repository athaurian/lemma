---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.10 (Leontief Input-Output Models)"
paper_slug: "alin-anton-11e-es110"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 115)"
rubric_files: []
has_diagram: false
---
## Problem

(a) Consider an open economy with a consumption matrix $C$ whose column sums are less than 1, and let $x$ be the production vector that satisfies an outside demand $d$, that is, $(I - C)^{-1}d = x$. Let $d_j$ be the demand vector that is obtained by increasing the $j$th entry of $d$ by 1 and leaving the other entries fixed. Prove that the production vector $x_j$ that meets this demand is

$$x_j = x + \text{jth column vector of } (I - C)^{-1}$$

(b) In words, what is the economic significance of the $j$th column vector of $(I - C)^{-1}$? [Hint: Look at $x_j - x$.]

## Hint

Write $d_j = d + e_j$, where $e_j$ is the $j$th standard unit vector, and use linearity of $(I - C)^{-1}$.

## Solution

(a) Let $e_j$ be the $j$th standard unit vector, so $d_j = d + e_j$. Since the column sums of $C$ are less than 1, Theorem 1.10.1 gives that $I - C$ is invertible. Therefore

$$x_j = (I - C)^{-1}d_j = (I - C)^{-1}(d + e_j) = (I - C)^{-1}d + (I - C)^{-1}e_j = x + (I - C)^{-1}e_j.$$

The vector $(I - C)^{-1}e_j$ is exactly the $j$th column vector of $(I - C)^{-1}$, so

$$x_j = x + \text{jth column vector of } (I - C)^{-1}.$$

(b) By part (a), $x_j - x$ is the $j$th column of $(I - C)^{-1}$. It is the extra production in each sector needed to meet one extra dollar of demand from sector $j$. Its $i$th entry is the additional output that sector $i$ must produce when demand for sector $j$'s product rises by one dollar.