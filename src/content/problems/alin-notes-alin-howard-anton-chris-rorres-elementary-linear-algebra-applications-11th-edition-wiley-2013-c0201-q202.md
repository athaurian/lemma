---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q202"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 202
question_label: "10"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q202.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 236)"
rubric_files: []
has_diagram: false
---

## Problem

Let $S = \{\mathbf{e}_1, \mathbf{e}_2\}$ be the standard basis for $\mathbb{R}^2$, and let $B = \{\mathbf{v}_1, \mathbf{v}_2\}$ be the basis that results when the vectors in $S$ are reflected about the line $y = x$.

(a) Find the transition matrix $P_{B \to S}$.

(b) Let $P = P_{B \to S}$ and show that $P^T = P_{S \to B}$.

## Hint

Reflection about $y = x$ swaps $\mathbf{e}_1$ and $\mathbf{e}_2$.

## Solution

(a) Reflection about $y = x$ sends $\mathbf{e}_1 = (1,0)$ to $(0,1)$ and $\mathbf{e}_2 = (0,1)$ to $(1,0)$. Hence $\mathbf{v}_1 = (0,1)$, $\mathbf{v}_2 = (1,0)$, and
$$P = P_{B \to S} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.$$

(b) $P$ is its own inverse, $P^2 = I$, so $P_{S \to B} = P^{-1} = P$. Since $P$ is symmetric, $P^T = P = P_{S \to B}$.
