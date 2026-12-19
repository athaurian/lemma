---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-2-221010-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 2)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-2-221010"
question_number: 1
question_label: "Slide 31"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-2-221010-q01.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 2) 221010.pdf (p. 31)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights."
---

## Problem

Tentukan fungsi pembangkit $G(z)$ dari barisan $x_n = \langle 8, 16, 32, 64, \dots \rangle$.

## Hint

Relate $x_n$ to the geometric sequence $y_n = \langle 1, 2, 4, 8, \dots \rangle$: $x_n$ is $y_n$ with its first three terms removed. Use the rule for removing terms from the front of a sequence.

## Solution

The underlying sequence is $y_n = \langle 1, 2, 4, 8, 16, 32, 64, \dots \rangle$ with $y_n = 2^n$, whose generating function is
$$H(z) = \sum_{n \ge 0} 2^n z^n = \frac{1}{1 - 2z}.$$

$x_n$ is obtained from $y_n$ by deleting the terms $1$, $2$, and $4$, that is $m = 3$ terms. The deletion rule gives
$$G(z) = z^{-3}\left[H(z) - (y_0 + y_1 z + y_2 z^2)\right] = \frac{1}{z^3}\left(\frac{1}{1 - 2z} - (1 + 2z + 4z^2)\right).$$

Putting the bracket over the common denominator $1 - 2z$:
$$1 - (1 + 2z + 4z^2)(1 - 2z) = 1 - (1 - 8z^3) = 8z^3,$$
hence
$$G(z) = \frac{1}{z^3} \cdot \frac{8z^3}{1 - 2z} = \frac{8}{1 - 2z}.$$

This is consistent directly: $x_n = 8 \cdot 2^n$, so $\sum_{n \ge 0} 8 \cdot 2^n z^n = \frac{8}{1 - 2z}$.
