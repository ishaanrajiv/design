// Compiled beside dist/Design.swift by .github/workflows/swift.yml: every name an app writes,
// written the way an app writes it, so a name Swift can't reach from outside fails the check.
import SwiftUI

struct UseDesign: View {
    var body: some View {
        VStack {
            Text("Title").font(Design.Typography.title)
            Text("Title").font(.designTitle)
            Text("42").font(.designFigure).foregroundStyle(Design.Text.secondary)
            Rectangle().fill(Design.Ground.raised).designLift()
            Rectangle().fill(Design.Part.track)
            Rectangle().fill(Design.Part.unlit)
            Rectangle().stroke(Design.Ground.lineStrong)
            RoundedRectangle(cornerRadius: Design.Radius.r2).fill(Design.Lit.fill)
            Text(Design.version).foregroundStyle(Design.Lit.on)
        }
        .tint(Design.Accent.lyrateTint)
    }
}

extension Font {
    static let inAnExtension = Font.designTitle
}
