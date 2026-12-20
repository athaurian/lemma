---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q189"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Chapter Review (Concepts Test)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-ct"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

If $\bar{x}$ is the center of mass of a system of masses $m_1, m_2, \dots, m_n$ distributed along a line at points with coordinates $x_1, x_2, \dots, x_n$, respectively, then $\sum_{i=1}^n (x_i - \bar{x})m_i = 0$.

## Hint

Expand the sum and use the defining formula for $\bar{x}$.

## Solution

By definition

$$\bar{x} = \frac{\sum_{i=1}^n x_i m_i}{\sum_{i=1}^n m_i},$$

so $\sum_{i=1}^n x_i m_i = \bar{x} \sum_{i=1}^n m_i$. Expanding,

$$\sum_{i=1}^n (x_i - \bar{x})m_i = \sum_{i=1}^n x_i m_i - \bar{x}\sum_{i=1}^n m_i = \bar{x}\sum_{i=1}^n m_i - \bar{x}\sum_{i=1}^n m_i = 0.$$

The identity says that the total first moment about the center of mass equals zero.

$$\boxed{\text{True}}$$
