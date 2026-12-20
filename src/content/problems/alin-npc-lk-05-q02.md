---
id: "alin-npc-lk-05-q02"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05"
question_number: 2
question_label: "A2"
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK5 (optional)/LK5_TL_Mei2026.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Berikan dua contoh fungsi yang bukan transformasi linear serta buktikan!

## Hint

A linear map must send the zero vector to the zero vector and must satisfy $F(u + v) = F(u) + F(v)$. Breaking either condition with one concrete pair of inputs is enough.

## Solution

**Example 1.** $f: \mathbb{R} \to \mathbb{R}$, $f(x) = x^{2}$. A linear map would satisfy $f(1 + 1) = f(1) + f(1)$, but $f(2) = 4$ while $f(1) + f(1) = 1 + 1 = 2$. Since $f$ does not preserve addition, it is not a linear transformation.

**Example 2.** $g: \mathbb{R}^{2} \to \mathbb{R}^{2}$, $g(x,y) = (x + 1, y)$. Every linear map satisfies $g(0,0) = (0,0)$, but $g(0,0) = (1,0) \neq (0,0)$. Hence $g$ is not linear. The same failure appears with scalar multiplication: $g(2(1,0)) = (3,0)$ while $2g(1,0) = (4,0)$.
