---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q197"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.4, Problem Set 1.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps14"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 86 / book p. 77)"
rubric_files: []
references:
  - kind: figure
    label: "Figure 4"
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
    page: 86
has_diagram: false
---

## Problem

From $\text{area}(OBP) \le \text{area}(\text{sector } OAP) \le \text{area}(OAP) + \text{area}(ABPQ)$ in Figure 4, show that
$$\cos t \le \frac{t}{\sin t} \le 2 - \cos t$$
and thus obtain another proof that $\lim_{t\to 0}(\sin t)/t = 1$.

## Hint

In the unit circle, $\text{area}(OBP) = \frac{1}{2}\cos t\sin t$, $\text{area}(\text{sector } OAP) = \frac{1}{2}t$, $\text{area}(OAP) = \frac{1}{2}\sin t$, and the remaining piece has area $\frac{1}{2}\sin t(1 - \cos t)$.

## Solution

For $0 < t < \pi/2$ in the unit circle, $B = (\cos t, 0)$, $P = (\cos t, \sin t)$, $A = (1, 0)$. Then
$$\text{area}(OBP) = \frac{1}{2}\cos t\sin t, \qquad \text{area}(\text{sector } OAP) = \frac{1}{2}t,$$
and the region $OAP$ together with $ABPQ$ has area $\frac{1}{2}\sin t + \frac{1}{2}\sin t(1 - \cos t) = \frac{1}{2}\sin t(2 - \cos t)$.

The area comparison gives
$$\frac{1}{2}\cos t\sin t \le \frac{1}{2}t \le \frac{1}{2}\sin t(2 - \cos t).$$
Dividing by $\frac{1}{2}\sin t > 0$ yields $\cos t \le \dfrac{t}{\sin t} \le 2 - \cos t$. As $t \to 0$, both $\cos t$ and $2 - \cos t$ tend to $1$, so by the Squeeze Theorem $\dfrac{t}{\sin t} \to 1$, and therefore $\dfrac{\sin t}{t} \to 1$.
