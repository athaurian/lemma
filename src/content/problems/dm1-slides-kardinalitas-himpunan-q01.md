---
id: "dm1-slides-kardinalitas-himpunan-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Kardinalitas Himpunan"
paper_slug: "dm1-slides-kardinalitas-himpunan"
question_number: 1
question_label: "Contoh: Infinite Countable Set"
points: null
language: "id"
topics:
  - "functions-and-sequences"
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-kardinalitas-himpunan-q01.py"
source_files:
  - "md_01/slides/kardinalitas_himpunan.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example (slide 5 of 10). The deck prints no academic year, term, or point weights."
  - "The deck contains its own worked proof, which was transcribed into English and cross-checked with a Python script."
---

## Problem

Tunjukkan bahwa himpunan bilangan bulat ganjil positif $A = \{1, 3, 5, 7, \ldots\}$ bersifat countable

## Hint

Exhibit an explicit bijection from $\mathbb{Z}^{+}$ to $A$, then prove it is both injective and surjective.

## Solution

Since $A$ is infinite, it suffices to exhibit a one-to-one correspondence between the positive integers $\mathbb{Z}^{+}$ and $A$. In other words, we show $|A| = |\mathbb{Z}^{+}| = \aleph_0$.

Define $f : \mathbb{Z}^{+} \to A$ by $f(n) = 2n - 1$. We show that $f$ is bijective.

- **Injective.** If $f(n) = f(m)$, then $2n - 1 = 2m - 1$, so $n = m$.
- **Surjective.** Let $t$ be a positive odd integer. Then $t = 2k - 1$ with $k = \frac{t+1}{2} \in \mathbb{Z}^{+}$, so $t = f(k)$.

The map $f$ is a bijection, which makes $A$ countably infinite with $|A| = \aleph_0$. In particular, $A$ is countable.
