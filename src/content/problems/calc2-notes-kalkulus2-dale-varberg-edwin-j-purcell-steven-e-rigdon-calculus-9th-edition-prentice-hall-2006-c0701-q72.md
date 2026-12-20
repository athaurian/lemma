---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q72"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 33
question_label: "13.5 Exercise 33"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 709)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $S_1$ and $S_2$ be disjoint laminas in the $xy$-plane of mass $m_1$ and $m_2$ with centers of mass $(\bar{x}_1,\bar{y}_1)$ and $(\bar{x}_2,\bar{y}_2)$. Show that the center of mass $(\bar{x},\bar{y})$ of the combined lamina $S_1\cup S_2$ satisfies

$$\bar{x} = \bar{x}_1\frac{m_1}{m_1+m_2}+\bar{x}_2\frac{m_2}{m_1+m_2}$$

with a similar formula for $\bar{y}$. Conclude that in finding $(\bar{x},\bar{y})$ the two laminas can be treated as if they were point masses at $(\bar{x}_1,\bar{y}_1)$ and $(\bar{x}_2,\bar{y}_2)$.

## Hint

Add the moments of the two laminas and divide by the total mass.

## Solution

For the combined lamina with density $\delta$, $$M_y = \iint_{S_1\cup S_2} x\delta\,dA = \iint_{S_1} x\delta\,dA + \iint_{S_2} x\delta\,dA = m_1\bar{x}_1 + m_2\bar{x}_2,$$ because $S_1$ and $S_2$ are disjoint, and similarly $M_x = m_1\bar{y}_1+m_2\bar{y}_2$. Dividing by the total mass $m_1+m_2$ gives $$\bar{x} = \frac{m_1\bar{x}_1+m_2\bar{x}_2}{m_1+m_2} = \bar{x}_1\frac{m_1}{m_1+m_2}+\bar{x}_2\frac{m_2}{m_1+m_2},$$ and the same formula holds for $\bar{y}$. These are exactly the coordinates of the center of mass of two point masses $m_1$ and $m_2$ placed at $(\bar{x}_1,\bar{y}_1)$ and $(\bar{x}_2,\bar{y}_2)$.
