---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q40"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 0.7, Problem Set 0.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps07"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "trigonometric-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 58 / book p. 49)"
rubric_files: []
references:
  - kind: figure
    label: "Figure 16"
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
    page: 58
has_diagram: false
---

## Problem

Let $\ell_1$ and $\ell_2$ be two nonvertical intersecting lines with slopes $m_1$ and $m_2$, respectively. If $\theta$, the angle from $\ell_1$ to $\ell_2$, is not a right angle, then
$$\tan\theta = \frac{m_2 - m_1}{1 + m_1 m_2}.$$
Show this using the fact that $\theta = \theta_2 - \theta_1$ in Figure 16.

## Hint

Use $\tan\theta = \tan(\theta_2 - \theta_1)$ together with $m_i = \tan\theta_i$.

## Solution

From the figure, $\theta = \theta_2 - \theta_1$ where $m_1 = \tan\theta_1$ and $m_2 = \tan\theta_2$. By the subtraction identity,
$$\tan\theta = \tan(\theta_2 - \theta_1) = \frac{\tan\theta_2 - \tan\theta_1}{1 + \tan\theta_2\tan\theta_1} = \frac{m_2 - m_1}{1 + m_1 m_2}.$$
The formula requires $1 + m_1 m_2 \ne 0$, which excludes $\theta = \pi/2$.
