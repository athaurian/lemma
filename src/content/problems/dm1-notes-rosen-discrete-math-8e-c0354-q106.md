---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q106"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 21
question_label: "21"
points: null
language: "en"
topics:
  - "strong-induction"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references:
  - kind: lemma
    label: Lemma 1
    source: Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 364
has_diagram: false
audit_notes:
  - "The source figure is vector artwork with no text layer, so it could not be transcribed. The solution substitutes an explicit coordinate polygon."
has_illegible: false
---

## Problem

In the proof of Lemma 1 we mentioned that many incorrect methods for finding a vertex $p$ such that the line segment $bp$ is an interior diagonal of $P$ have been published. This exercise presents some of the incorrect ways $p$ has been chosen in these proofs. Show, by considering one of the polygons drawn here, that for each of these choices of $p$, the line segment $bp$ is not necessarily an interior diagonal of $P$.

a) $p$ is the vertex of $P$ such that the angle $\angle abp$ is smallest.

b) $p$ is the vertex of $P$ with the least $x$-coordinate (other than $b$).

c) $p$ is the vertex of $P$ that is closest to $b$.

## Hint

Use the spiral polygon with vertices $(0,0), (8,0), (8,8), (1,8), (2,7), (6,7), (6,6), (5,6)$, take $b = (0,0)$, and check segment-by-segment that each suggested $p$ gives a $bp$ that leaves the polygon.

## Solution

The source figure is a drawing, so consider instead the simple polygon with vertices in order
$$b = (0,0), (8,0), (8,8), (1,8), (2,7), (6,7), (6,6), a = (5,6).$$
It is a spiral with b at the mouth. Here $a = (5,6)$ and $c = (8,0)$ are the neighbors of $b$ in the polygon.

- **a)** Among the vertices other than $a, b, c$, the smallest angle $\angle abp$ is attained at $p = (6,7)$.
- **b)** The vertex with the least $x$-coordinate other than $b$ is $p = (1,8)$.
- **c)** The vertex closest to $b$ is $p = (2,7)$.

For each of these three choices the open segment $bp$ crosses the edge from $(6,6)$ to $(5,6)$ (or another edge of the spiral wall), so it is not contained in the interior of $P$: it is not an interior diagonal. For example, the segment from $(0,0)$ to $(6,7)$ meets the line $y = 6$ at $x = 36/7 \approx 5.14$, which lies between $5$ and $6$, on the polygon edge. Hence none of the three rules is a correct way to choose $p$. (Ho's proof chooses $p$ so that $\angle bap$ is smallest, which is a different angle from the one in part (a).)
