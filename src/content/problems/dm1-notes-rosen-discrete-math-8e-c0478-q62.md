---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q62"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 62
question_label: "62"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q62.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 480)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that a basketball league has 32 teams, split into two conferences of 16 teams each. Each conference is split into three divisions. Suppose that the North Central Division has five teams. Each of the teams in the North Central Division plays four games against each of the other teams in this division, three games against each of the 11 remaining teams in the conference, and two games against each of the 16 teams in the other conference. In how many different orders can the games of one of the teams in the North Central Division be scheduled?

## Hint

Count the games first: 4 against each of 4 division rivals, 3 against each of 11 conference rivals, and 2 against each of 16 inter-conference rivals. Then arrange the multiset of opponents.

## Solution

One North Central team plays:

- $4 \cdot 4 = 16$ games against the other four teams of its division,
- $3 \cdot 11 = 33$ games against the other teams of its conference,
- $2 \cdot 16 = 32$ games against teams of the other conference.

The season has $16 + 33 + 32 = 81$ games. Scheduling orders are arrangements of this multiset of opponents, so the count is

$$\boxed{\frac{81!}{(4!)^4\,(3!)^{11}\,(2!)^{16}}}.$$

This is a 102-digit number, approximately $7.35 \times 10^{101}$.
