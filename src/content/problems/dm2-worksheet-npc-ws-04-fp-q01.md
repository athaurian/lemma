---
id: "dm2-worksheet-npc-ws-04-fp-q01"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 04 - Fungsi Pembangkit (Matematika Diskrit 2)"
paper_slug: "dm2-worksheet-npc-ws-04-fp"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-ws-04-fp-q01.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/WS 04 FP.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The sheet prints '2018/2019 Term 1', where Term 1 is the odd semester."
---

## Problem

Latihan 1: Carilah bentuk tertutup untuk fungsi pembangkit dari masing-masing barisan berikut:

a. $0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, \ldots$

b. $2, 6, 18, 54, 162, \ldots$

c. $2, 8, 24, 64, 160, \ldots$

d. $1, 1, 2, 2, 3, 3, 4, 4, \ldots$

e. $a_n = 4n + 3^n$ untuk $n = 0, 1, 2, \ldots$

f. $0, \frac{1}{1}, \frac{2}{2}, \frac{4}{3}, \frac{8}{4}, \frac{16}{5}, \ldots$

g. $1, 2, 3, 5, 8, 13, 21, 34, \ldots$

## Hint

Write each sequence as a coefficient list and identify its general term $a_n$, then use the geometric series, its derivatives, a recurrence for the Fibonacci-like part, or term-by-term integration for the terms with $1/n$.

## Solution

Let $G(z) = \sum_{n \ge 0} a_n z^n$ be the ordinary generating function of each sequence.

**a.** $a_0 = 0$ and $a_n = 1$ exactly when $n \equiv 1 \pmod{3}$, so the nonzero terms are $z, z^4, z^7, \ldots$:

$$G(z) = z + z^4 + z^7 + \cdots = \frac{z}{1 - z^3}.$$

**b.** $a_n = 2 \cdot 3^n$, so

$$G(z) = 2\sum_{n\ge0} (3z)^n = \frac{2}{1 - 3z}.$$

**c.** The terms are $a_n = (n+1)2^{n+1}$, so

$$G(z) = 2\sum_{n\ge0} (n+1)(2z)^n = \frac{2}{(1 - 2z)^2}.$$

**d.** $a_n = \lfloor n/2 \rfloor + 1$, which is a constant sequence interlaced with a step-2 sequence:

$$G(z) = (1 + z + z^2 + \cdots)(1 + z^2 + z^4 + \cdots) = \frac{1}{(1-z)(1-z^2)}.$$

**e.** Split the sum:

$$G(z) = 4\sum_{n\ge0} n z^n + \sum_{n\ge0} 3^n z^n = \frac{4z}{(1-z)^2} + \frac{1}{1 - 3z}.$$

**f.** Here $a_0 = 0$ and $a_n = \frac{2^{n-1}}{n}$ for $n \ge 1$. Since $\sum_{n\ge1} \frac{w^n}{n} = -\ln(1-w)$ with $w = 2z$:

$$G(z) = \frac{1}{2}\sum_{n\ge1} \frac{(2z)^n}{n} = -\frac{1}{2}\ln(1-2z) = \frac{1}{2}\ln\frac{1}{1-2z}.$$

**g.** This is the Fibonacci sequence shifted: $a_n = a_{n-1} + a_{n-2}$ with $a_0 = 1$ and $a_1 = 2$. Then

$$G(z) - 1 - 2z = z(G(z) - 1) + z^2 G(z) \implies G(z)(1 - z - z^2) = 1 + z,$$

so

$$G(z) = \frac{1+z}{1 - z - z^2}.$$
