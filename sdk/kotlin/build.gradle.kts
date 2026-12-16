// SPDX-License-Identifier: Apache-2.0
plugins {
    kotlin("jvm") version "2.4.21"
    `maven-publish`
}

group = "be.erdesigns"
version = "1.3.0"

repositories {
    mavenCentral()
}

kotlin {
    jvmToolchain(21)
}

dependencies {
    implementation(kotlin("stdlib"))
}

java {
    withSourcesJar()
}

tasks.test {
    // The suite is a plain console runner, not a JUnit test source set; compile it but do not
    // fail the build because Gradle finds no discovered tests.
    failOnNoDiscoveredTests = false
}

publishing {
    publications {
        create<MavenPublication>("maven") {
            from(components["java"])
            pom {
                name.set("ERD Report Client (Kotlin)")
                description.set(
                    "One client for ERD Report Cloud, the report-server container and " +
                        "the local erd-report-render binary.",
                )
                url.set("https://github.com/erdesigns-eu/erd-report-sdk")
                licenses {
                    license {
                        name.set("Apache License, Version 2.0")
                        url.set("https://www.apache.org/licenses/LICENSE-2.0.txt")
                        distribution.set("repo")
                    }
                }
                developers {
                    developer {
                        name.set("ERDesigns")
                    }
                }
                scm {
                    connection.set("scm:git:https://github.com/erdesigns-eu/erd-report-sdk.git")
                    developerConnection.set("scm:git:ssh://git@github.com/erdesigns-eu/erd-report-sdk.git")
                    url.set("https://github.com/erdesigns-eu/erd-report-sdk")
                    tag.set("clients-v1.3.0")
                }
            }
        }
    }
}
