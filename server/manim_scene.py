from manim import *


class ExplanationScene(Scene):
    def __init__(self, steps, final_answer, **kwargs):
        self.steps = steps
        self.final_answer = final_answer
        super().__init__(**kwargs)

    def construct(self):
        title = Text("Step-by-step Explanation", font_size=36)
        title.to_edge(UP)
        self.play(Write(title))
        self.wait(0.5)

        y_pos = 2
        for step in self.steps[:4]:
            body = step.get('body', '')[:80]
            text = Text(body, font_size=20)
            text.move_to([0, y_pos, 0])
            self.play(Write(text))
            self.wait(0.5)
            y_pos -= 1

        final = Text(f"Answer: {self.final_answer}", font_size=28, color=GREEN)
        final.to_edge(DOWN)
        self.play(Write(final))
        self.wait(1)
