---
id: dm1-slides-strong-induction-bagian-1-q02
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 1 - Strong Induction (Bagian 1)
paper_slug: dm1-slides-strong-induction-bagian-1
question_number: 2
question_label: Soal 2
points: null
language: id
topics:
- strong-induction
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
source_files:
- md_01/slides/strong_induction_bagian_1.pdf (p. 12)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The slides print no academic year, term, or point weights, so those fields are Unknown or null.
- The deck states the problem without a solution, so the proof below is self-derived.
duplicate_of: dm1-slides-strong-induction-bagian-2-q01
also_appeared_in:
- dm1-slides-strong-induction-bagian-2-q01
---

## Problem

Buktikan bahwa setiap uang sebesar Rp 10.000,- ; Rp 11.000,- ; Rp 12.000,- atau yang lebih besar (dalam kelipatan Rp 1000,-) dapat dibuat dengan menggunakan uang pecahan Rp 2000-an dan Rp 5000-an saja.

## Hint

Work in thousands of rupiah: show that every integer $n \ge 10$ has the form $n = 2a + 5b$ with $a, b \ge 0$. Adding one Rp 2000 note raises a representation by 2, so strong induction needs only the three consecutive base cases 10, 11, and 12 to cover every larger amount.

## Solution

Measure money in thousands of rupiah. The claim is that for every integer $n \ge 10$ there exist integers $a, b \ge 0$ with

$$n = 2a + 5b,$$

where $a$ counts the Rp 2000 notes and $b$ counts the Rp 5000 notes.

Let $P(n)$ be the statement that $n = 2a + 5b$ for some $a, b \ge 0$.

*Base cases.*
- $10 = 5 + 5$, so $P(10)$ is true with $a = 0$, $b = 2$.
- $11 = 5 + 2 + 2 + 2$, so $P(11)$ is true with $a = 3$, $b = 1$.
- $12 = 2 + 2 + 2 + 2 + 2 + 2$, so $P(12)$ is true with $a = 6$, $b = 0$.

*Inductive step.* Let $n \ge 13$ and assume $P(j)$ is true for every $10 \le j < n$. Since $n - 2 \ge 11 \ge 10$, the inductive hypothesis applies to $n - 2$: there are $a, b \ge 0$ with $n - 2 = 2a + 5b$. Then

$$n = 2a + 5b + 2 = 2(a + 1) + 5b,$$

so $P(n)$ is true as well, using one more Rp 2000 note.

*Conclusion.* By strong induction, $P(n)$ is true for every integer $n \ge 10$: each amount of Rp 10.000 or more, in multiples of Rp 1000, can be formed from Rp 2000 and Rp 5000 notes.
