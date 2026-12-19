import Foundation

/// Same Supabase project as the website. Both values are public (row-level
/// security protects the data) and come from build settings. Empty = off.
struct Backend {
    let url: URL
    let anonKey: String

    static let shared: Backend? = {
        let info = Bundle.main.infoDictionary ?? [:]
        guard let host = info["SupabaseHost"] as? String, !host.isEmpty,
              let key = info["SupabaseAnonKey"] as? String, !key.isEmpty,
              let url = URL(string: "https://\(host)/rest/v1/") else { return nil }
        return Backend(url: url, anonKey: key)
    }()

    func request(_ table: String, query: [URLQueryItem] = [], token: String? = nil) -> URLRequest {
        var request = URLRequest(url: url.appending(path: table).appending(queryItems: query))
        request.setValue(anonKey, forHTTPHeaderField: "apikey")
        request.setValue("Bearer \(token ?? anonKey)", forHTTPHeaderField: "Authorization")
        return request
    }
}
