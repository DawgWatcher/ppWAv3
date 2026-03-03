//
//  The_Pup_Pad_WebAppApp.swift
//  The Pup Pad WebApp
//
//  Created by David Lauer-Lopez on 3/3/26.
//

import SwiftUI

@main
struct The_Pup_Pad_WebAppApp: App {
    var body: some Scene {
        DocumentGroup(newDocument: The_Pup_Pad_WebAppDocument()) { file in
            ContentView(document: file.$document)
        }
    }
}
