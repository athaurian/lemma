---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q196"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.4, Problem Set 1.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps14"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 86 / book p. 77)"
rubric_files: []
references:
  - kind: theorem
    label: "Theorem A (Limits of Trigonometric Functions)"
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
    page: 83
    excerpt: |-
      Theorem A Limits of Trigonometric Functions. For every real number $c$ in the function's domain: 1. $\lim_{t\to c}\sin t = \sin c$, 2. $\lim_{t\to c}\cos t = \cos c$, 3. $\lim_{t\to c}\tan t = \tan c$, 4. $\lim_{t\to c}\cot t = \cot c$, 5. $\lim_{t\to c}\sec t = \sec c$, 6. $\lim_{t\to c}\csc t = \csc c$.
has_diagram: false
---

## Problem

Prove statements 5 and 6 of Theorem A using Theorem 1.3A.

## Hint

Write $\sec t = 1/\cos t$ and $\csc t = 1/\sin t$ and use the quotient law.

## Solution

Statement 5: $\sec t = \dfrac{1}{\cos t}$ and $\cos c \ne 0$. By the quotient law and statement 2,
$$\lim_{t\to c}\sec t = \frac{1}{\lim_{t\to c}\cos t} = \frac{1}{\cos c} = \sec c.$$
Statement 6: $\csc t = \dfrac{1}{\sin t}$ and $\sin c \ne 0$. Hence
$$\lim_{t\to c}\csc t = \frac{1}{\lim_{t\to c}\sin t} = \frac{1}{\sin c} = \csc c.$$
