---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q195"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.4, Problem Set 1.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps14"
question_number: 21
question_label: "21"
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

Prove statements 3 and 4 of Theorem A using Theorem 1.3A.

## Hint

Write $\tan t = \sin t/\cos t$ and $\cot t = \cos t/\sin t$, then use the quotient law together with statements 1 and 2.

## Solution

Statement 3: $\tan t = \dfrac{\sin t}{\cos t}$, and $\cos c \ne 0$ since $c$ is in the domain of tangent. By the quotient law (Theorem 1.3A) and statements 1 and 2,
$$\lim_{t\to c}\tan t = \frac{\lim_{t\to c}\sin t}{\lim_{t\to c}\cos t} = \frac{\sin c}{\cos c} = \tan c.$$
Statement 4: $\cot t = \dfrac{\cos t}{\sin t}$, and $\sin c \ne 0$ since $c$ is in the domain of cotangent. Hence
$$\lim_{t\to c}\cot t = \frac{\lim_{t\to c}\cos t}{\lim_{t\to c}\sin t} = \frac{\cos c}{\sin c} = \cot c.$$
