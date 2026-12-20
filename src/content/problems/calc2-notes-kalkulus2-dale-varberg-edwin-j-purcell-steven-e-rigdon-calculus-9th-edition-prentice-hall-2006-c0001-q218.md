---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q218"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 57
question_label: "57"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 32)"
rubric_files: []
has_diagram: false
---

## Problem

57. Construct a geometric proof using Figure 15 that shows two lines are perpendicular if and only if their slopes are negative reciprocals of one another.

## Hint

Put the intersection at the origin and use the right triangle formed by the points $(0,0)$, $(1,m_1)$, $(1,m_2)$ together with the Pythagorean theorem.

## Solution

Let two nonvertical lines meet at the origin with slopes $m_1$ and $m_2$, and take the points $A=(1,m_1)$ and $B=(1,m_2)$ on them.

**If the lines are perpendicular**, the triangle $OAB$ has a right angle at $O$, so by the Pythagorean theorem $OA^2+OB^2=AB^2$. Now

$$OA^2=1+m_1^2,\qquad OB^2=1+m_2^2,\qquad AB^2=(m_2-m_1)^2$$

Substituting:

$$(1+m_1^2)+(1+m_2^2)=(m_2-m_1)^2=m_1^2-2m_1m_2+m_2^2$$

$$2=-2m_1m_2 \Longrightarrow m_1m_2=-1 \Longrightarrow m_2=-\frac{1}{m_1}$$

**Conversely**, if $m_1m_2=-1$, then the computation above runs backwards to give $OA^2+OB^2=AB^2$, so by the converse of the Pythagorean theorem the angle at $O$ is right and the lines are perpendicular.
