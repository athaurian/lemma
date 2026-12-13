---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q202"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 76
question_label: "76"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

76. Prove or disprove each of these statements about the floor and ceiling functions.

a) $\lfloor \lceil x \rceil \rfloor = \lceil x \rceil$ for all real numbers $x$.

b) $\lfloor x + y \rfloor = \lfloor x \rfloor + \lfloor y \rfloor$ for all real numbers $x$ and $y$.

c) $\lceil \lceil x/2 \rceil / 2 \rceil = \lceil x/4 \rceil$ for all real numbers $x$.

d) $\lfloor \sqrt{\lceil x \rceil} \rfloor = \lfloor \sqrt{x} \rfloor$ for all positive real numbers $x$.

e) $\lfloor x \rfloor + \lfloor y \rfloor + \lfloor x + y \rfloor \le \lfloor 2x \rfloor + \lfloor 2y \rfloor$ for all real numbers $x$ and $y$.

## Hint

Items (a), (c), (e) are true; (b), (d) are false. For (c) set $k = \lceil x/4 \rceil$ and bracket $x$ between $4(k-1)$ and $4k$. For (e) write $x = m + r$, $y = n + s$ with $r, s \in [0, 1)$.

## Solution

a) True: $\lceil x \rceil$ is an integer, and $\lfloor k \rfloor = k$ for integers $k$.

b) False: $x = y = 1/2$ gives $\lfloor 1 \rfloor = 1 \ne 0 = \lfloor 1/2 \rfloor + \lfloor 1/2 \rfloor$.

c) True. Let $k = \lceil x/4 \rceil$, so $4(k - 1) < x \le 4k$, i.e. $2(k-1) < x/2 \le 2k$. Hence $\lceil x/2 \rceil \in \{2k - 1, 2k\}$: if it is $2k-1$ then $\lceil (2k-1)/2 \rceil = k$, and if it is $2k$ then $\lceil k \rceil = k$. So the left side is $k = \lceil x/4 \rceil$.

d) False: $x = 1/4$ gives $\lfloor \sqrt{\lceil 1/4 \rceil} \rfloor = \lfloor \sqrt{1} \rfloor = 1$, but $\lfloor \sqrt{1/4} \rfloor = \lfloor 1/2 \rfloor = 0$.

e) True. Write $x = m + r$ and $y = n + s$ with $m, n$ integers and $r, s \in [0, 1)$. Then $\lfloor x \rfloor + \lfloor y \rfloor + \lfloor x + y \rfloor = 2m + 2n + \lfloor r + s \rfloor$ and $\lfloor 2x \rfloor + \lfloor 2y \rfloor = 2m + 2n + \lfloor 2r \rfloor + \lfloor 2s \rfloor$. Since $\lfloor r + s \rfloor \le 1$ and $\lfloor 2r \rfloor + \lfloor 2s \rfloor \ge 1$ whenever $r + s \ge 1$ (else one of $r, s$ is $\ge 1/2$, giving $\lfloor 2r \rfloor \ge 1$ or $\lfloor 2s \rfloor \ge 1$), while both sides have no extra term when $r + s < 1$ (then $\lfloor r+s \rfloor = 0$), the inequality holds.
