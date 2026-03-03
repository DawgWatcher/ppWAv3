//
//  ContentView.swift
//  The Pup Pad WebApp
//
//  Created by David Lauer-Lopez on 3/3/26.
//

import SwiftUI

struct ContentView: View {
    @Binding var document: The_Pup_Pad_WebAppDocument

    var body: some View {
        TextEditor(text: $document.text)
    }
}

#Preview {
    ContentView(document: .constant(The_Pup_Pad_WebAppDocument()))
}
