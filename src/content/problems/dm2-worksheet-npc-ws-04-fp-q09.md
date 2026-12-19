---
id: "dm2-worksheet-npc-ws-04-fp-q09"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 04 - Fungsi Pembangkit (Matematika Diskrit 2)"
paper_slug: "dm2-worksheet-npc-ws-04-fp"
question_number: 9
question_label: "9 & 10"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-ws-04-fp-q09.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/WS 04 FP.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints 'Latihan 9 & 10' as one block with parts a and b, so both parts share one entry."
  - "Part b is solved for the literal reading that order matters: each denomination appears 1 to 4 times, and the orderings of each multiset are counted with a multinomial coefficient. Without order the count would be 2."
---

## Problem

Latihan 9 & 10. (jika urutan diperhatikan) Gunakan fungsi pembangkit untuk mendapatkan cara membayar uang sebanyak 100 rupiah dengan menggunakan pecahan

a. 5, 10, 20 dan 50 rupiah

b. 5, 10, 20, 50 rupiah dengan setiap pecahan minimal diambil 1 dan maksimal diambil 4.

## Hint

An ordered payment is a sequence of coins, so in part (a) use $1/(1 - (z^5+z^{10}+z^{20}+z^{50}))$. In part (b) each denomination appears 1 to 4 times, so first find the possible count tuples, then count the orderings of each with a multinomial coefficient.

## Solution

**(a)** A payment is an ordered sequence of coins. Choosing each coin contributes $z^d$, so sequences are counted by

$$1 + (z^5+z^{10}+z^{20}+z^{50}) + (z^5+z^{10}+z^{20}+z^{50})^2 + \cdots = \frac{1}{1-z^5-z^{10}-z^{20}-z^{50}}.$$

Hence the number of ordered payments is

$$[z^{100}]\frac{1}{1-z^5-z^{10}-z^{20}-z^{50}} = 48007.$$

Equivalently, with $c_0 = 1$, $c_n = 0$ for $n < 0$, and $c_n = c_{n-5} + c_{n-10} + c_{n-20} + c_{n-50}$ for $n \ge 1$, the value is $c_{100} = 48007$.

**(b)** Let $m_5, m_{10}, m_{20}, m_{50} \in \{1,2,3,4\}$ be the number of coins of each denomination. They must satisfy

$$5m_5 + 10m_{10} + 20m_{20} + 50m_{50} = 100,$$

whose only solutions are $(m_5,m_{10},m_{20},m_{50}) = (2,2,1,1)$ and $(4,1,1,1)$. For fixed counts the coins form a word with repeated letters, so the number of orderings is a multinomial coefficient:

$$\frac{6!}{2!\,2!\,1!\,1!} = 180 \qquad \text{and} \qquad \frac{7!}{4!\,1!\,1!\,1!} = 210.$$

Total: $180 + 210 = 390$.

In generating function form, the count is the sum over $m$ of $m!\,[u^m z^{100}]\prod_{d} \left(uz^d + \frac{(uz^d)^2}{2!} + \frac{(uz^d)^3}{3!} + \frac{(uz^d)^4}{4!}\right)$ for $d \in \{5,10,20,50\}$.
